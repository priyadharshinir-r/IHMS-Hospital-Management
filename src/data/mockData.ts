import { EmergencyCase, MedicationAlert, HospitalStats, PregnancyCare, AccessibilityCare, AuditLog, HospitalBranch } from '@/types';

export const hospitalBranches: HospitalBranch[] = [
  { id: '1', name: 'Apollo Main Branch', address: '123 Healthcare Ave, Medical District', phone: '+1-555-0123' },
  { id: '2', name: 'City Hospital – Unit 2', address: '456 Wellness Blvd, Downtown', phone: '+1-555-0124' },
  { id: '3', name: 'Apollo Children Hospital', address: '789 Pediatric Way, Family Quarter', phone: '+1-555-0125' },
];

export const mockHospitalStats: HospitalStats = {
  opdVisitsToday: 342,
  currentIPDPatients: 186,
  icuOccupancy: 18,
  emergencyCasesToday: 24,
  medicationAlertsToday: 8,
  doctorsOnDuty: 42,
  avgWaitingTime: 28,
  bedAvailability: {
    general: 67,
    icu: 4,
  },
  dischargesPlanned: 23,
};

export const mockEmergencyCases: EmergencyCase[] = [
  {
    id: 'EMG-2024-001',
    type: 'ACCIDENT',
    ambulanceStatus: 'EN_ROUTE',
    eta: 12,
    destinationER: 'ER-1',
    sosSource: 'APP',
    patientId: 'PT-7845',
    priority: 'HIGH',
    timestamp: new Date('2024-01-15T10:30:00'),
  },
  {
    id: 'EMG-2024-002',
    type: 'STROKE',
    ambulanceStatus: 'ASSIGNED',
    eta: 8,
    destinationER: 'ER-2',
    sosSource: 'VOICE',
    patientId: 'PT-7846',
    priority: 'HIGH',
    timestamp: new Date('2024-01-15T10:45:00'),
  },
  {
    id: 'EMG-2024-003',
    type: 'CHEST_PAIN',
    ambulanceStatus: 'TRANSPORTING',
    eta: 5,
    destinationER: 'ER-1',
    sosSource: 'WEARABLE',
    patientId: 'PT-7847',
    priority: 'HIGH',
    timestamp: new Date('2024-01-15T11:00:00'),
  },
  {
    id: 'EMG-2024-004',
    type: 'PREGNANCY',
    ambulanceStatus: 'REACHED',
    eta: 0,
    destinationER: 'ER-3',
    sosSource: 'APP',
    patientId: 'PT-7848',
    priority: 'MEDIUM',
    timestamp: new Date('2024-01-15T11:15:00'),
  },
  {
    id: 'EMG-2024-005',
    type: 'ACCIDENT',
    ambulanceStatus: 'ASSIGNED',
    eta: 18,
    destinationER: 'ER-2',
    sosSource: 'VOICE',
    patientId: 'PT-7849',
    priority: 'MEDIUM',
    timestamp: new Date('2024-01-15T11:30:00'),
  },
];

export const mockMedicationAlerts: MedicationAlert[] = [
  {
    id: 'MED-2024-001',
    patientId: 'PT-7123',
    drugs: ['Warfarin', 'Aspirin'],
    riskLevel: 'CRITICAL',
    actionTaken: 'BLOCKED',
    timestamp: new Date('2024-01-15T09:15:00'),
    doctorId: 'DR-0042',
  },
  {
    id: 'MED-2024-002',
    patientId: 'PT-7124',
    drugs: ['Lisinopril', 'Potassium Supplements'],
    riskLevel: 'HIGH',
    actionTaken: 'MODIFIED',
    timestamp: new Date('2024-01-15T09:30:00'),
    doctorId: 'DR-0043',
  },
  {
    id: 'MED-2024-003',
    patientId: 'PT-7125',
    drugs: ['Simvastatin', 'Clarithromycin'],
    riskLevel: 'HIGH',
    actionTaken: 'OVERRIDDEN',
    timestamp: new Date('2024-01-15T10:00:00'),
    doctorId: 'DR-0044',
  },
  {
    id: 'MED-2024-004',
    patientId: 'PT-7126',
    drugs: ['Digoxin', 'Amiodarone'],
    riskLevel: 'CRITICAL',
    actionTaken: 'BLOCKED',
    timestamp: new Date('2024-01-15T10:15:00'),
    doctorId: 'DR-0045',
  },
  {
    id: 'MED-2024-005',
    patientId: 'PT-7127',
    drugs: ['Metformin', 'Iodinated Contrast'],
    riskLevel: 'MEDIUM',
    actionTaken: 'MODIFIED',
    timestamp: new Date('2024-01-15T10:30:00'),
    doctorId: 'DR-0046',
  },
];

export const mockPregnancyCare: PregnancyCare = {
  activeCases: 156,
  highRiskCases: 23,
  upcomingANCVisits: 45,
  emergencyAlerts: 3,
};

export const mockAccessibilityCare: AccessibilityCare = {
  totalUsers: 89,
  breakdown: {
    visuallyImpaired: 34,
    hearingImpaired: 28,
    motorDisabled: 27,
  },
  voiceSOSTriggers: 12,
};

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'AUD-2024-001',
    category: 'EMERGENCY',
    action: 'SOS Triggered',
    timestamp: new Date('2024-01-15T10:30:00'),
    userId: 'PT-7845',
    details: 'Emergency SOS triggered via mobile app for accident case',
  },
  {
    id: 'AUD-2024-002',
    category: 'MEDICATION',
    action: 'Drug Interaction Blocked',
    timestamp: new Date('2024-01-15T09:15:00'),
    userId: 'DR-0042',
    details: 'Critical drug interaction between Warfarin and Aspirin blocked',
  },
  {
    id: 'AUD-2024-003',
    category: 'ACCESS',
    action: 'Voice SOS Activated',
    timestamp: new Date('2024-01-15T10:45:00'),
    userId: 'PT-7846',
    details: 'Voice-based emergency alert activated by visually impaired patient',
  },
  {
    id: 'AUD-2024-004',
    category: 'COMPLIANCE',
    action: 'NABH Audit Log',
    timestamp: new Date('2024-01-15T08:00:00'),
    userId: 'ADMIN-001',
    details: 'Daily compliance check completed - all systems operational',
  },
];

export const medicationAlerts7Days = [
  { day: 'Mon', critical: 3, high: 7, medium: 12, low: 8 },
  { day: 'Tue', critical: 2, high: 5, medium: 10, low: 6 },
  { day: 'Wed', critical: 4, high: 8, medium: 15, low: 9 },
  { day: 'Thu', critical: 1, high: 6, medium: 11, low: 7 },
  { day: 'Fri', critical: 3, high: 9, medium: 14, low: 8 },
  { day: 'Sat', critical: 2, high: 4, medium: 8, low: 5 },
  { day: 'Sun', critical: 1, high: 3, medium: 6, low: 4 },
];

export const emergencyTrends = [
  { month: 'Jan', accidents: 45, strokes: 23, chestPain: 67, pregnancy: 12, other: 34 },
  { month: 'Feb', accidents: 52, strokes: 28, chestPain: 71, pregnancy: 15, other: 38 },
  { month: 'Mar', accidents: 48, strokes: 25, chestPain: 69, pregnancy: 18, other: 36 },
  { month: 'Apr', accidents: 58, strokes: 32, chestPain: 74, pregnancy: 14, other: 42 },
  { month: 'May', accidents: 62, strokes: 29, chestPain: 78, pregnancy: 16, other: 45 },
  { month: 'Jun', accidents: 55, strokes: 31, chestPain: 72, pregnancy: 20, other: 39 },
];

// Additional data for executive dashboard
export const opdTrend7Days = [
  { day: 'Mon', count: 285 },
  { day: 'Tue', count: 312 },
  { day: 'Wed', count: 298 },
  { day: 'Thu', count: 335 },
  { day: 'Fri', count: 342 },
  { day: 'Sat', count: 267 },
  { day: 'Sun', count: 189 },
];

export const emergencyCasesByType = [
  { type: 'ACCIDENT', value: 8 },
  { type: 'STROKE', value: 4 },
  { type: 'CHEST_PAIN', value: 7 },
  { type: 'PREGNANCY', value: 3 },
  { type: 'OTHER', value: 2 },
];

// OPD & IPD Operations Data
export const opdAppointmentsToday = [
  { time: '09:00', patient: 'PT-1001', doctor: 'Dr. Smith', department: 'Cardiology', status: 'Completed' },
  { time: '09:30', patient: 'PT-1002', doctor: 'Dr. Johnson', department: 'Neurology', status: 'In Progress' },
  { time: '10:00', patient: 'PT-1003', doctor: 'Dr. Williams', department: 'Orthopedics', status: 'Waiting' },
  { time: '10:30', patient: 'PT-1004', doctor: 'Dr. Brown', department: 'Pediatrics', status: 'Scheduled' },
  { time: '11:00', patient: 'PT-1005', doctor: 'Dr. Davis', department: 'Gynecology', status: 'Scheduled' },
];

export const ipdPatients = [
  { id: 'IPD-001', patientId: 'PT-2001', patientName: 'John Doe', ward: 'Ward A', bed: 'A-101', doctor: 'Dr. Smith', admissionDate: '2024-01-10', los: 5 },
  { id: 'IPD-002', patientId: 'PT-2002', patientName: 'Jane Smith', ward: 'Ward B', bed: 'B-205', doctor: 'Dr. Johnson', admissionDate: '2024-01-12', los: 3 },
  { id: 'IPD-003', patientId: 'PT-2003', patientName: 'Robert Johnson', ward: 'ICU', bed: 'ICU-01', doctor: 'Dr. Williams', admissionDate: '2024-01-08', los: 7 },
  { id: 'IPD-004', patientId: 'PT-2004', patientName: 'Mary Williams', ward: 'Ward A', bed: 'A-102', doctor: 'Dr. Brown', admissionDate: '2024-01-11', los: 4 },
  { id: 'IPD-005', patientId: 'PT-2005', patientName: 'James Brown', ward: 'Private', bed: 'P-301', doctor: 'Dr. Davis', admissionDate: '2024-01-09', los: 6 },
];

export const bedOccupancyData = [
  { date: '2024-01-09', general: 65, icu: 15, private: 28 },
  { date: '2024-01-10', general: 68, icu: 16, private: 30 },
  { date: '2024-01-11', general: 70, icu: 18, private: 32 },
  { date: '2024-01-12', general: 67, icu: 17, private: 29 },
  { date: '2024-01-13', general: 72, icu: 19, private: 35 },
  { date: '2024-01-14', general: 75, icu: 20, private: 33 },
  { date: '2024-01-15', general: 73, icu: 18, private: 31 },
];

// Laboratory Data
export const labTestsOrdered = [
  { test: 'Complete Blood Count', patientId: 'PT-3001', time: '08:30', status: 'Pending', department: 'Hematology' },
  { test: 'Lipid Panel', patientId: 'PT-3002', time: '09:15', status: 'In Progress', department: 'Biochemistry' },
  { test: 'Liver Function Test', patientId: 'PT-3003', time: '10:00', status: 'Pending', department: 'Biochemistry' },
  { test: 'COVID-19 PCR', patientId: 'PT-3004', time: '10:30', status: 'Critical', department: 'Microbiology' },
  { test: 'Thyroid Panel', patientId: 'PT-3005', time: '11:00', status: 'Pending', department: 'Endocrinology' },
];

export const criticalLabValues = [
  { patientId: 'PT-4001', test: 'Troponin I', value: '2.5 ng/mL', normal: '<0.04 ng/mL', time: '09:45', status: 'Critical' },
  { patientId: 'PT-4002', test: 'Potassium', value: '6.8 mmol/L', normal: '3.5-5.0 mmol/L', time: '10:15', status: 'Critical' },
  { patientId: 'PT-4003', test: 'Glucose', value: '450 mg/dL', normal: '70-100 mg/dL', time: '10:30', status: 'Critical' },
];

export const testVolumeByDepartment = [
  { department: 'Biochemistry', volume: 145 },
  { department: 'Hematology', volume: 98 },
  { department: 'Microbiology', volume: 67 },
  { department: 'Pathology', volume: 89 },
  { department: 'Radiology', volume: 156 },
];

// Pregnancy Care Data
export const pregnancyCases = [
  { id: 'PRG-001', patientId: 'PT-5001', gestationalAge: '32 weeks', riskStatus: 'High Risk', nextAppointment: '2024-01-18', doctor: 'Dr. Williams' },
  { id: 'PRG-002', patientId: 'PT-5002', gestationalAge: '28 weeks', riskStatus: 'Normal', nextAppointment: '2024-01-20', doctor: 'Dr. Johnson' },
  { id: 'PRG-003', patientId: 'PT-5003', gestationalAge: '36 weeks', riskStatus: 'High Risk', nextAppointment: '2024-01-16', doctor: 'Dr. Brown' },
  { id: 'PRG-004', patientId: 'PT-5004', gestationalAge: '24 weeks', riskStatus: 'Normal', nextAppointment: '2024-01-22', doctor: 'Dr. Davis' },
  { id: 'PRG-005', patientId: 'PT-5005', gestationalAge: '30 weeks', riskStatus: 'High Risk', nextAppointment: '2024-01-19', doctor: 'Dr. Miller' },
];

// Billing Data
export const recentBills = [
  { patientId: 'PT-6001', amount: 2500, status: 'Paid', date: '2024-01-15', department: 'Cardiology' },
  { patientId: 'PT-6002', amount: 1800, status: 'Pending', date: '2024-01-15', department: 'Neurology' },
  { patientId: 'PT-6003', amount: 3200, status: 'Insurance', date: '2024-01-14', department: 'Orthopedics' },
  { patientId: 'PT-6004', amount: 950, status: 'Paid', date: '2024-01-14', department: 'Pediatrics' },
  { patientId: 'PT-6005', amount: 4500, status: 'Pending', date: '2024-01-13', department: 'ICU' },
];

export const revenueByDepartment = [
  { department: 'Cardiology', revenue: 45000 },
  { department: 'Neurology', revenue: 32000 },
  { department: 'Orthopedics', revenue: 38000 },
  { department: 'Pediatrics', revenue: 28000 },
  { department: 'Gynecology', revenue: 25000 },
  { department: 'ICU', revenue: 67000 },
];

// User Management Data
export const systemUsers = [
  { id: 'USR-001', name: 'Dr. Sarah Johnson', role: 'Doctor', department: 'Cardiology', status: 'Active', lastLogin: '2024-01-15 08:30' },
  { id: 'USR-002', name: 'Emily Davis', role: 'Nurse', department: 'Emergency', status: 'Active', lastLogin: '2024-01-15 07:45' },
  { id: 'USR-003', name: 'James Wilson', role: 'Pharmacist', department: 'Pharmacy', status: 'Active', lastLogin: '2024-01-15 09:00' },
  { id: 'USR-004', name: 'Maria Garcia', role: 'Lab Technician', department: 'Laboratory', status: 'Active', lastLogin: '2024-01-15 08:15' },
  { id: 'USR-005', name: 'Lisa Anderson', role: 'Receptionist', department: 'Front Desk', status: 'Inactive', lastLogin: '2024-01-14 16:30' },
];