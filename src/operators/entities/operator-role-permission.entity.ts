import { OperatorRole } from '../enums/operator-role.enum';

export enum OperatorPermission {
  ORGANIZATION_VIEW = 'ORGANIZATION_VIEW',
  ORGANIZATION_UPDATE = 'ORGANIZATION_UPDATE',
  STAFF_VIEW = 'STAFF_VIEW',
  STAFF_INVITE = 'STAFF_INVITE',
  STAFF_MANAGE = 'STAFF_MANAGE',
  ROLE_ASSIGN = 'ROLE_ASSIGN',
  CUSTOMER_VIEW = 'CUSTOMER_VIEW',
  CUSTOMER_MANAGE = 'CUSTOMER_MANAGE',
  COLLATERAL_VIEW = 'COLLATERAL_VIEW',
  COLLATERAL_MANAGE = 'COLLATERAL_MANAGE',
  LOAN_VIEW = 'LOAN_VIEW',
  LOAN_CREATE = 'LOAN_CREATE',
  LOAN_APPROVE = 'LOAN_APPROVE',
  LOAN_SETTLE = 'LOAN_SETTLE',
  CUSTODY_VIEW = 'CUSTODY_VIEW',
  CUSTODY_MANAGE = 'CUSTODY_MANAGE',
}

export const DEFAULT_ROLE_PERMISSIONS: Record<OperatorRole, OperatorPermission[]> = {
  [OperatorRole.OWNER]: Object.values(OperatorPermission),
  [OperatorRole.ADMIN]: Object.values(OperatorPermission).filter(
    (p) => p !== OperatorPermission.ORGANIZATION_UPDATE,
  ),
  [OperatorRole.MANAGER]: [
    OperatorPermission.ORGANIZATION_VIEW,
    OperatorPermission.STAFF_VIEW,
    OperatorPermission.CUSTOMER_VIEW,
    OperatorPermission.CUSTOMER_MANAGE,
    OperatorPermission.COLLATERAL_VIEW,
    OperatorPermission.COLLATERAL_MANAGE,
    OperatorPermission.LOAN_VIEW,
    OperatorPermission.LOAN_CREATE,
    OperatorPermission.LOAN_APPROVE,
    OperatorPermission.LOAN_SETTLE,
    OperatorPermission.CUSTODY_VIEW,
    OperatorPermission.CUSTODY_MANAGE,
  ],
  [OperatorRole.APPRAISER]: [
    OperatorPermission.ORGANIZATION_VIEW,
    OperatorPermission.CUSTOMER_VIEW,
    OperatorPermission.COLLATERAL_VIEW,
    OperatorPermission.COLLATERAL_MANAGE,
    OperatorPermission.LOAN_VIEW,
    OperatorPermission.CUSTODY_VIEW,
  ],
  [OperatorRole.CASHIER]: [
    OperatorPermission.ORGANIZATION_VIEW,
    OperatorPermission.CUSTOMER_VIEW,
    OperatorPermission.COLLATERAL_VIEW,
    OperatorPermission.LOAN_VIEW,
    OperatorPermission.LOAN_SETTLE,
    OperatorPermission.CUSTODY_VIEW,
  ],
  [OperatorRole.VIEWER]: [
    OperatorPermission.ORGANIZATION_VIEW,
    OperatorPermission.STAFF_VIEW,
    OperatorPermission.CUSTOMER_VIEW,
    OperatorPermission.COLLATERAL_VIEW,
    OperatorPermission.LOAN_VIEW,
    OperatorPermission.CUSTODY_VIEW,
  ],
};

export class OperatorRolePermission {
  id: string;
  organizationId: string;
  role: OperatorRole;
  permission: OperatorPermission;
  createdAt: Date;
}
