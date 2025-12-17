import { UserRole, RolePermissions } from '@/types/auth';

export const roleLabels: Record<UserRole, string> = {
  MD_ADMIN: 'Managing Director / Hospital Admin',
  CEO_ADMIN: 'CEO / Executive Admin',
  DOCTOR: 'Medical Doctor',
  NURSE: 'Nursing Staff',
  PHARMACIST: 'Pharmacist',
  LAB_TECHNICIAN: 'Laboratory Technician',
  RECEPTIONIST: 'Receptionist',
  BILLING_STAFF: 'Billing Staff',
  EMERGENCY_STAFF: 'Emergency Staff',
  IT_ADMIN: 'IT Administrator',
  QUALITY_AUDITOR: 'Quality Auditor',
};

export const roleDescriptions: Record<UserRole, string> = {
  MD_ADMIN: 'Full hospital management access and oversight',
  CEO_ADMIN: 'Executive level access to all hospital operations',
  DOCTOR: 'Medical care and patient management access',
  NURSE: 'Patient care and nursing duties access',
  PHARMACIST: 'Medication management and pharmacy operations',
  LAB_TECHNICIAN: 'Laboratory test management and reporting',
  RECEPTIONIST: 'Patient registration and appointment management',
  BILLING_STAFF: 'Billing, insurance, and financial operations',
  EMERGENCY_STAFF: 'Emergency department operations and triage',
  IT_ADMIN: 'System administration and technical support',
  QUALITY_AUDITOR: 'Compliance, audit, and quality assurance',
};

export const getRolePermissions = (role: UserRole): RolePermissions => {
  const basePermissions = {
    canViewDashboard: true,
    canManageEmergency: false,
    canViewMedicationAlerts: false,
    canAccessAuditLogs: false,
    canManageUsers: false,
    canViewBilling: false,
    canManageLabReports: false,
    canAccessPatientData: false,
    canManageAppointments: false,
    canViewAnalytics: false,
  };

  switch (role) {
    case 'MD_ADMIN':
    case 'CEO_ADMIN':
      return {
        ...basePermissions,
        canManageEmergency: true,
        canViewMedicationAlerts: true,
        canAccessAuditLogs: true,
        canManageUsers: true,
        canViewBilling: true,
        canManageLabReports: true,
        canAccessPatientData: true,
        canManageAppointments: true,
        canViewAnalytics: true,
      };

    case 'DOCTOR':
      return {
        ...basePermissions,
        canManageEmergency: true,
        canViewMedicationAlerts: true,
        canAccessPatientData: true,
        canManageAppointments: true,
        canViewAnalytics: true,
      };

    case 'NURSE':
      return {
        ...basePermissions,
        canManageEmergency: true,
        canViewMedicationAlerts: true,
        canAccessPatientData: true,
        canManageAppointments: true,
      };

    case 'PHARMACIST':
      return {
        ...basePermissions,
        canViewMedicationAlerts: true,
        canAccessPatientData: true,
      };

    case 'LAB_TECHNICIAN':
      return {
        ...basePermissions,
        canManageLabReports: true,
        canAccessPatientData: true,
      };

    case 'EMERGENCY_STAFF':
      return {
        ...basePermissions,
        canManageEmergency: true,
        canAccessPatientData: true,
      };

    case 'RECEPTIONIST':
      return {
        ...basePermissions,
        canManageAppointments: true,
        canAccessPatientData: true,
      };

    case 'BILLING_STAFF':
      return {
        ...basePermissions,
        canViewBilling: true,
        canAccessPatientData: true,
      };

    case 'QUALITY_AUDITOR':
      return {
        ...basePermissions,
        canAccessAuditLogs: true,
        canViewAnalytics: true,
      };

    case 'IT_ADMIN':
      return {
        ...basePermissions,
        canManageUsers: true,
        canViewAnalytics: true,
      };

    default:
      return basePermissions;
  }
};

export const getAccessibleRoutes = (role: UserRole): string[] => {
  const permissions = getRolePermissions(role);
  const routes: string[] = [];

  // Dashboard is always accessible
  routes.push('/');

  if (permissions.canManageEmergency) {
    routes.push('/emergency');
  }

  if (permissions.canViewMedicationAlerts) {
    routes.push('/pharmacy');
  }

  if (permissions.canAccessAuditLogs) {
    routes.push('/audit');
  }

  if (permissions.canViewBilling) {
    routes.push('/billing');
  }

  if (permissions.canManageLabReports) {
    routes.push('/laboratory');
  }

  if (permissions.canManageAppointments) {
    routes.push('/opd-ipd');
  }

  if (permissions.canManageUsers) {
    routes.push('/settings');
  }

  // Add pregnancy and accessibility routes for medical staff
  if (['MD_ADMIN', 'CEO_ADMIN', 'DOCTOR', 'NURSE', 'EMERGENCY_STAFF'].includes(role)) {
    routes.push('/pregnancy');
    routes.push('/accessibility');
  }

  return routes;
};

export const canAccessRoute = (role: UserRole, route: string): boolean => {
  const accessibleRoutes = getAccessibleRoutes(role);
  return accessibleRoutes.includes(route);
};