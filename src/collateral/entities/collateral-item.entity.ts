import { CollateralCategory, CollateralStatus } from '../enums/collateral.enum';

export class CollateralItem {
  id: string;
  organizationId: string;
  customerId: string;
  externalReference?: string;
  category: CollateralCategory;
  title: string;
  description?: string;
  brand?: string;
  model?: string;
  serialNumber?: string;
  quantity: number;
  unit: string;
  declaredValueAmount?: string;
  declaredValueCurrency?: string;
  status: CollateralStatus;
  intakeAt?: Date;
  custodyStartedAt?: Date;
  releasedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
