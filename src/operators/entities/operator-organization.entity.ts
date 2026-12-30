import { OperatorOrganizationStatus } from '../enums/operator-status.enum';

export class OperatorOrganization {
  id: string;
  name: string;
  legalName?: string;
  registrationNumber?: string;
  status: OperatorOrganizationStatus;
  email?: string;
  phone?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
  timezone: string;
  defaultCurrency: string;
  createdAt: Date;
  updatedAt: Date;
}
