import { ConditionGrade } from '../enums/collateral.enum';

export class CollateralConditionReport {
  id: string;
  collateralItemId: string;
  organizationId: string;
  grade: ConditionGrade;
  summary: string;
  defects?: string[];
  accessoriesIncluded?: string[];
  inspectionNotes?: string;
  inspectedByUserId: string;
  inspectedAt: Date;
  attachmentIds: string[];
  createdAt: Date;
  updatedAt: Date;
}
