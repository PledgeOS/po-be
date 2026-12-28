import { OperatorRole } from '../enums/operator-role.enum';
import { StaffMembershipStatus } from '../enums/operator-status.enum';

export class OperatorStaffMembership {
  id: string;
  organizationId: string;
  userId: string;
  role: OperatorRole;
  status: StaffMembershipStatus;
  invitedByUserId?: string;
  invitedAt?: Date;
  joinedAt?: Date;
  suspendedAt?: Date;
  removedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
