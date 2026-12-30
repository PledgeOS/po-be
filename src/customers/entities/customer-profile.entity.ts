import { CustomerStatus, KycStatus } from '../enums/customer-status.enum';

export class CustomerProfile {
  id: string;
  organizationId: string;
  userId?: string;
  externalReference?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  dateOfBirth?: Date;
  email?: string;
  phone?: string;
  nationalIdHash?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  status: CustomerStatus;
  kycStatus: KycStatus;
  kycVerifiedAt?: Date;
  riskRating?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
