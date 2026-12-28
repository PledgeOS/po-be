import { CollateralAttachmentType } from '../enums/collateral.enum';

export class CollateralAttachment {
  id: string;
  collateralItemId: string;
  organizationId: string;
  type: CollateralAttachmentType;
  fileName: string;
  mimeType: string;
  storageKey: string;
  sizeBytes: number;
  sha256?: string;
  caption?: string;
  capturedAt?: Date;
  uploadedByUserId: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}
