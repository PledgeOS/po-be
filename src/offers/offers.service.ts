import { createHash, randomUUID } from 'crypto';
import { LoanOffer } from './entities/loan-offer.entity';
import {
  LoanOfferFee,
  LoanOfferTerms,
} from './entities/loan-offer-terms.entity';
import {
  InterestRateType,
  LoanOfferStatus,
  OfferTermStatus,
  RepaymentFrequency,
} from './enums/offer.enum';

export interface CreateLoanOfferInput {
  organizationId: string;
  collateralItemId: string;
  appraisalId: string;
  customerId: string;
  createdByUserId: string;
  currency: string;
  terms: CreateLoanOfferTermsInput;
  expiresAt?: Date;
  metadata?: Record<string, unknown>;
  onChainReference?: string;
}

export interface CreateLoanOfferTermsInput {
  principalAmount: string;
  currency: string;
  interestRateBps: number;
  interestRateType: InterestRateType;
  termDays: number;
  repaymentFrequency: RepaymentFrequency;
  installmentCount: number;
  gracePeriodDays?: number;
  lateFeeAmount?: string;
  lateFeeRateBps?: number;
  penaltyRateBps?: number;
  fees?: LoanOfferFee[];
  ltvBps?: number;
  collateralValuationAmount?: string;
  collateralValuationCurrency?: string;
  appraisalId?: string;
  expiresAt?: Date;
  internalNotes?: string;
}

export interface ReviseLoanOfferTermsInput {
  offer: LoanOffer;
  currentTerms: LoanOfferTerms;
  actorUserId: string;
  changes: Partial<CreateLoanOfferTermsInput>;
}

/**
 * Domain service for loan offers and immutable, versioned terms.
 *
 * Persistence is intentionally abstracted: callers persist the returned
 * aggregates via their repository layer. This keeps the model usable
 * regardless of ORM choice while enforcing versioning/integrity rules.
 */
export class OffersService {
  createOffer(input: CreateLoanOfferInput): { offer: LoanOffer; terms: LoanOfferTerms } {
    this.validateTermsInput(input.terms);

    const now = new Date();
    const offerId = randomUUID();
    const terms = this.buildTerms({
      offerId,
      version: 1,
      previousTermsId: undefined,
      actorUserId: input.createdByUserId,
      input: input.terms,
      now,
    });

    const offer: LoanOffer = {
      id: offerId,
      organizationId: input.organizationId,
      collateralItemId: input.collateralItemId,
      appraisalId: input.appraisalId,
      customerId: input.customerId,
      createdByUserId: input.createdByUserId,
      status: LoanOfferStatus.DRAFT,
      currency: input.currency,
      currentTermsId: terms.id,
      currentTermsVersion: terms.version,
      expiresAt: input.expiresAt ?? input.terms.expiresAt,
      onChainReference: input.onChainReference,
      metadata: input.metadata,
      createdAt: now,
      updatedAt: now,
    };

    return { offer, terms };
  }

  /**
   * Creates a new immutable terms version. The previous version is marked
   * SUPERSEDED and the offer's currentTerms pointer advances.
   */
  reviseTerms(input: ReviseLoanOfferTermsInput): { offer: LoanOffer; previousTerms: LoanOfferTerms; nextTerms: LoanOfferTerms } {
    const { offer, currentTerms, actorUserId, changes } = input;

    if (offer.id !== currentTerms.offerId) {
      throw new Error('Terms do not belong to the offer');
    }
    if (currentTerms.id !== offer.currentTermsId) {
      throw new Error('Only the current terms version can be revised');
    }
    if (
      [LoanOfferStatus.ACCEPTED, LoanOfferStatus.WITHDRAWN, LoanOfferStatus.DECLINED].includes(
        offer.status,
      )
    ) {
      throw new Error(`Cannot revise terms for an offer in ${offer.status} status`);
    }

    const merged: CreateLoanOfferTermsInput = {
      principalAmount: changes.principalAmount ?? currentTerms.principalAmount,
      currency: changes.currency ?? currentTerms.currency,
      interestRateBps: changes.interestRateBps ?? currentTerms.interestRateBps,
      interestRateType: changes.interestRateType ?? currentTerms.interestRateType,
      termDays: changes.termDays ?? currentTerms.termDays,
      repaymentFrequency: changes.repaymentFrequency ?? currentTerms.repaymentFrequency,
      installmentCount: changes.installmentCount ?? currentTerms.installmentCount,
      gracePeriodDays: changes.gracePeriodDays ?? currentTerms.gracePeriodDays,
      lateFeeAmount: changes.lateFeeAmount ?? currentTerms.lateFeeAmount,
      lateFeeRateBps: changes.lateFeeRateBps ?? currentTerms.lateFeeRateBps,
      penaltyRateBps: changes.penaltyRateBps ?? currentTerms.penaltyRateBps,
      fees: changes.fees ?? currentTerms.fees,
      ltvBps: changes.ltvBps ?? currentTerms.ltvBps,
      collateralValuationAmount:
        changes.collateralValuationAmount ?? currentTerms.collateralValuationAmount,
      collateralValuationCurrency:
        changes.collateralValuationCurrency ?? currentTerms.collateralValuationCurrency,
      appraisalId: changes.appraisalId ?? currentTerms.appraisalId,
      expiresAt: changes.expiresAt ?? currentTerms.expiresAt,
      internalNotes: changes.internalNotes ?? currentTerms.internalNotes,
    };
    this.validateTermsInput(merged);

    const now = new Date();
    const nextTerms = this.buildTerms({
      offerId: offer.id,
      version: currentTerms.version + 1,
      previousTermsId: currentTerms.id,
      actorUserId,
      input: merged,
      now,
    });

    const supersededPrevious: LoanOfferTerms = {
      ...currentTerms,
      status: OfferTermStatus.SUPERSEDED,
      supersededAt: now,
      supersededByTermsId: nextTerms.id,
    };

    const updatedOffer: LoanOffer = {
      ...offer,
      currentTermsId: nextTerms.id,
      currentTermsVersion: nextTerms.version,
      currency: nextTerms.currency,
      expiresAt: nextTerms.expiresAt ?? offer.expiresAt,
      updatedAt: now,
    };

    return { offer: updatedOffer, previousTerms: supersededPrevious, nextTerms };
  }

  markAccepted(
    offer: LoanOffer,
    terms: LoanOfferTerms,
    acceptedByUserId: string,
    acceptedAt: Date = new Date(),
  ): LoanOffer {
    if (offer.currentTermsId !== terms.id) {
      throw new Error('Only the current terms version can be accepted');
    }
    if (offer.status !== LoanOfferStatus.SENT && offer.status !== LoanOfferStatus.PENDING_REVIEW) {
      throw new Error(`Offer in ${offer.status} status cannot be accepted`);
    }
    if (offer.expiresAt && acceptedAt > offer.expiresAt) {
      throw new Error('Offer has expired');
    }
    return {
      ...offer,
      status: LoanOfferStatus.ACCEPTED,
      acceptedTermsId: terms.id,
      acceptedTermsVersion: terms.version,
      acceptedAt,
      acceptedByUserId,
      updatedAt: acceptedAt,
    };
  }

  computeTermsHash(payload: Record<string, unknown>): string {
    const canonical = this.canonicalize(payload);
    return createHash('sha256').update(canonical).digest('hex');
  }

  verifyTermsIntegrity(terms: LoanOfferTerms): boolean {
    const payload = this.termsPayloadFromEntity(terms);
    return this.computeTermsHash(payload) === terms.termsHash;
  }

  private buildTerms(args: {
    offerId: string;
    version: number;
    previousTermsId?: string;
    actorUserId: string;
    input: CreateLoanOfferTermsInput;
    now: Date;
  }): LoanOfferTerms {
    const { offerId, version, previousTermsId, actorUserId, input, now } = args;
    const payload = this.toHashPayload(offerId, version, previousTermsId, input);
    const canonicalPayload = this.canonicalize(payload);
    const termsHash = createHash('sha256').update(canonicalPayload).digest('hex');

    return {
      id: randomUUID(),
      offerId,
      version,
      status: OfferTermStatus.ACTIVE,
      previousTermsId,
      principalAmount: this.normalizeMoney(input.principalAmount),
      currency: input.currency.toUpperCase(),
      interestRateBps: input.interestRateBps,
      interestRateType: input.interestRateType,
      termDays: input.termDays,
      repaymentFrequency: input.repaymentFrequency,
      installmentCount: input.installmentCount,
      gracePeriodDays: input.gracePeriodDays ?? 0,
      lateFeeAmount: input.lateFeeAmount ? this.normalizeMoney(input.lateFeeAmount) : undefined,
      lateFeeRateBps: input.lateFeeRateBps,
 
