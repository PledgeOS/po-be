export enum LoanOfferStatus {
  DRAFT = 'DRAFT',
  PENDING_REVIEW = 'PENDING_REVIEW',
  SENT = 'SENT',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  EXPIRED = 'EXPIRED',
  WITHDRAWN = 'WITHDRAWN',
  SUPERSEDED = 'SUPERSEDED',
}

export enum InterestRateType {
  FLAT = 'FLAT',
  SIMPLE = 'SIMPLE',
  AMORTIZED = 'AMORTIZED',
}

export enum RepaymentFrequency {
  ONE_TIME = 'ONE_TIME',
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  BIWEEKLY = 'BIWEEKLY',
  MONTHLY = 'MONTHLY',
}

export enum OfferTermStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  SUPERSEDED = 'SUPERSEDED',
  VOID = 'VOID',
}

export enum FeeType {
  ORIGINATION = 'ORIGINATION',
  SERVICE = 'SERVICE',
  LATE = 'LATE',
  STORAGE = 'STORAGE',
  OTHER = 'OTHER',
}
