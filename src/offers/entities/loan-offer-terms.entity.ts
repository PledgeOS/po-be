import {
  FeeType,
  InterestRateType,
  OfferTermStatus,
  RepaymentFrequency,
} from '../enums/offer.enum';

export class LoanOfferFee {
  type: FeeType;
  label: string;
  /** Fixed amount in the offer currency. Mutually exclusive with rateBps in practice. */
  amount?: string;
  /** Basis-points rate applied to principal (100 bps = 1%). */
  rateBps?: number;
  /** When true the fee is charged upfront and deducted from disbursement. */
  deductedFromDisbursement: boolean;
}

export class LoanOfferTerms {
  /**
   * Immutable, versioned snapshot of the economic terms of an offer.
   * Rows are NEVER mutated after creation (except status transitions that
   * mark a prior version SUPERSEDED). Any change produces a new version.
   */
  id: string;
  offerId: string;
  version: number;
  status: OfferTermStatus;

  /** The version this row was derived from, if any. */
  previousTermsId?: string;

  principalAmount: string;
  currency: string;

  interestRateBps: number;
  interestRateType: InterestRateType;

  termDays: number;
  repaymentFrequency: RepaymentFrequency;
  /** Number of scheduled installments; 1 for ONE_TIME. */
  installmentCount: number;

  gracePeriodDays: number;
  lateFeeAmount?: string;
  lateFeeRateBps?: number;
  penaltyRateBps?: number;

  fees: LoanOfferFee[];

  /** Loan-to-value in basis points, captured at the time terms were authored. */
  ltvBps?: number;
  collateralValuationAmount?: string;
  collateralValuationCurrency?: string;
  appraisalId?: string;

  /** ISO-8601 timestamp after which these terms may not be accepted. */
  expiresAt?: Date;

  /** SHA-256 (hex) of the canonicalized terms payload for integrity/audit. */
  termsHash: string;
  /** Canonical JSON payload that was hashed; stored for deterministic replay. */
  canonicalPayload: string;

  createdByUserId: string;
  createdAt: Date;
  /** When this version stopped being the active one. */
  supersededAt?: Date;
  supersededByTermsId?: string;

  /** Free-form operator notes visible to staff only. */
  internalNotes?: string;
}
