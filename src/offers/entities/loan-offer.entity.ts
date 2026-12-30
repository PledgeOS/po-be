import { LoanOfferStatus } from '../enums/offer.enum';

export class LoanOffer {
  id: string;
  organizationId: string;
  collateralItemId: string;
  appraisalId: string;
  customerId: string;
  createdByUserId: string;
  reviewedByUserId?: string;

  status: LoanOfferStatus;
  currency: string;

  /**
   * Points to the currently active immutable terms version for this offer.
   * A new LoanOfferTerms row is created for every revision; this id advances.
   */
  currentTermsId: string;
  currentTermsVersion: number;

  acceptedTermsId?: string;
  acceptedTermsVersion?: number;
  acceptedAt?: Date;
  acceptedByUserId?: string;

  sentAt?: Date;
  expiresAt?: Date;
  declinedAt?: Date;
  declineReason?: string;
  withdrawnAt?: Date;
  withdrawnReason?: string;

  /**
   * Opaque on-chain reference linking this offer/loan to a contract record.
   * Never store personal data on-chain; this is an identifier only.
   */
  onChainReference?: string;

  metadata?: Record<string, unknown>;

  createdAt: Date;
  updatedAt: Date;
}
