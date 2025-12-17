export interface EmergencyCase {
  id: string;
  type: 'ACCIDENT' | 'STROKE' | 'CHEST_PAIN' | 'PREGNANCY' | 'OTHER';
  ambulanceStatus: 'ASSIGNED' | 'EN_ROUTE' | 'REACHED' | 'TRANSPORTING';
  eta: number; // minutes
  destinationER: string;
  sosSource: 'APP' | 'VOICE' | 'WEARABLE';
  patientId: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  timestamp: Date;
}

export interface MedicationAlert {
  id: string;
  patientId: string;
  drugs: string[];
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  actionTaken: 'BLOCKED' | 'OVERRIDDEN' | 'MODIFIED';
  timestamp: Date;
  doctorId: string;
}

export interface KPICard {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon: string;
  color: string;
}

export interface HospitalStats {
  opdVisitsToday: number;
  currentIPDPatients: number;
  icuOccupancy: number;
  emergencyCasesToday: number;
  medicationAlertsToday: number;
  doctorsOnDuty: number;
  avgWaitingTime: number;
  bedAvailability: {
    general: number;
    icu: number;
  };
  dischargesPlanned: number;
}

export interface PregnancyCare {
  activeCases: number;
  highRiskCases: number;
  upcomingANCVisits: number;
  emergencyAlerts: number;
}

export interface AccessibilityCare {
  totalUsers: number;
  breakdown: {
    visuallyImpaired: number;
    hearingImpaired: number;
    motorDisabled: number;
  };
  voiceSOSTriggers: number;
}

export interface AuditLog {
  id: string;
  category: 'EMERGENCY' | 'MEDICATION' | 'ACCESS' | 'COMPLIANCE';
  action: string;
  timestamp: Date;
  userId: string;
  details: string;
}

export interface HospitalBranch {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  children?: NavigationItem[];
}