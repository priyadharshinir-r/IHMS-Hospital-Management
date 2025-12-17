export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  licenseNumber?: string;
  phoneNumber?: string;
  avatar?: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
}

export type UserRole = 
  | 'MD_ADMIN'           // Managing Director / Hospital Admin
  | 'CEO_ADMIN'          // CEO / Executive Admin
  | 'DOCTOR'             // Medical Doctor
  | 'NURSE'              // Nursing Staff
  | 'PHARMACIST'         // Pharmacy Staff
  | 'LAB_TECHNICIAN'     // Laboratory Technician
  | 'RECEPTIONIST'       // Front Desk / Reception
  | 'BILLING_STAFF'      // Billing and Finance
  | 'EMERGENCY_STAFF'    // Emergency Department
  | 'IT_ADMIN'           // IT System Administrator
  | 'QUALITY_AUDITOR';   // Quality and Compliance Auditor

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  department?: string;
  licenseNumber?: string;
  phoneNumber?: string;
  agreeToTerms: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export interface RolePermissions {
  canViewDashboard: boolean;
  canManageEmergency: boolean;
  canViewMedicationAlerts: boolean;
  canAccessAuditLogs: boolean;
  canManageUsers: boolean;
  canViewBilling: boolean;
  canManageLabReports: boolean;
  canAccessPatientData: boolean;
  canManageAppointments: boolean;
  canViewAnalytics: boolean;
}