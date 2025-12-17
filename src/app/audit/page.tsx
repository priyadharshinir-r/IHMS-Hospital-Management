'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  mockAuditLogs 
} from '@/data/mockData';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Clock,
  Activity,
  Users,
  Lock,
  Eye,
  Calendar,
  TrendingUp
} from 'lucide-react';

export default function AuditCompliance() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Compliance metrics
  const complianceMetrics = {
    emergencyResponseTime: 94,
    medicationSafetyChecks: 98.5,
    dataAccessCompliance: 99.2,
    auditLogCompleteness: 100,
    systemUptime: 99.8,
    backupSuccess: 100,
    nabhReadiness: 92,
    jciReadiness: 88,
  };

  // Audit log categories
  const auditCategories = [
    { name: 'Emergency', count: mockAuditLogs.filter(log => log.category === 'EMERGENCY').length, color: 'bg-red-100 text-red-800', icon: AlertTriangle },
    { name: 'Medication', count: mockAuditLogs.filter(log => log.category === 'MEDICATION').length, color: 'bg-yellow-100 text-yellow-800', icon: Shield },
    { name: 'Access', count: mockAuditLogs.filter(log => log.category === 'ACCESS').length, color: 'bg-blue-100 text-blue-800', icon: Users },
    { name: 'Compliance', count: mockAuditLogs.filter(log => log.category === 'COMPLIANCE').length, color: 'bg-green-100 text-green-800', icon: CheckCircle },
  ];

  // Timeline data for emergency response
  const emergencyTimeline = [
    { time: '09:15', event: 'SOS Triggered', patient: 'PT-7845', type: 'Accident', status: 'completed' },
    { time: '09:17', event: 'Ambulance Assigned', patient: 'PT-7845', type: 'Accident', status: 'completed' },
    { time: '09:25', event: 'Reached Patient', patient: 'PT-7845', type: 'Accident', status: 'completed' },
    { time: '09:35', event: 'Transporting to Hospital', patient: 'PT-7845', type: 'Accident', status: 'completed' },
    { time: '09:45', event: 'ER Arrival', patient: 'PT-7845', type: 'Accident', status: 'completed' },
    { time: '09:50', event: 'Treatment Started', patient: 'PT-7845', type: 'Accident', status: 'in-progress' },
  ];

  const medicationTimeline = [
    { time: '09:15', event: 'Drug Interaction Detected', patient: 'PT-7123', drugs: 'Warfarin + Aspirin', risk: 'Critical', action: 'Blocked' },
    { time: '09:20', event: 'Doctor Notified', patient: 'PT-7123', drugs: 'Warfarin + Aspirin', risk: 'Critical', action: 'Blocked' },
    { time: '09:25', event: 'Alternative Prescribed', patient: 'PT-7123', drugs: 'Clopidogrel', risk: 'Low', action: 'Modified' },
    { time: '09:30', event: 'Patient Monitored', patient: 'PT-7123', drugs: 'Clopidogrel', risk: 'Low', action: 'Modified' },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Audit & Compliance</h1>
            <p className="text-gray-600">Compliance & trust</p>
          </div>

          {/* Compliance Metrics */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">NABH / JCI Readiness Status</h3>
                  <p className="text-sm text-gray-600">Hospital is fully compliant with national and international healthcare standards</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-green-600">95.3%</p>
                <p className="text-sm text-gray-600">Overall Compliance</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{complianceMetrics.emergencyResponseTime}%</p>
                <p className="text-xs text-gray-600">Emergency Response Time</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{complianceMetrics.medicationSafetyChecks}%</p>
                <p className="text-xs text-gray-600">Medication Safety Checks</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{complianceMetrics.dataAccessCompliance}%</p>
                <p className="text-xs text-gray-600">Data Access Compliance</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{complianceMetrics.auditLogCompleteness}%</p>
                <p className="text-xs text-gray-600">Audit Log Completeness</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{complianceMetrics.systemUptime}%</p>
                <p className="text-xs text-gray-600">System Uptime</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Audit Logs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Audit Logs</h3>
                <div className="flex items-center space-x-2 text-blue-600">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-medium">{mockAuditLogs.length} Logs Today</span>
                </div>
              </div>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {mockAuditLogs.map((log) => {
                  const CategoryIcon = auditCategories.find(cat => cat.name === log.category)?.icon || FileText;
                  const CategoryColor = auditCategories.find(cat => cat.name === log.category)?.color || 'bg-gray-100 text-gray-800';
                  return (
                    <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className={`p-2 rounded-lg ${CategoryColor}`}>
                        <CategoryIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium text-gray-900">{log.action}</p>
                          <span className="text-xs text-gray-500">{log.timestamp.toLocaleTimeString()}</span>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">{log.details}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>User: {log.userId}</span>
                          <span>•</span>
                          <span>ID: {log.id}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compliance Checklist */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Compliance Checklist</h3>
                <div className="flex items-center space-x-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">All Standards Met</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-900">NABH Standards</span>
                  </div>
                  <span className="text-sm text-green-600">92% Ready</span>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-900">JCI Safety Indicators</span>
                  </div>
                  <span className="text-sm text-blue-600">88% Ready</span>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-900">HIPAA Compliance</span>
                  </div>
                  <span className="text-sm text-green-600">100% Compliant</span>
                </div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-900">Data Protection</span>
                  </div>
                  <span className="text-sm text-green-600">GDPR Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Views */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Emergency Response Timeline */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Emergency Response Timeline</h3>
                <div className="flex items-center space-x-2 text-red-600">
                  <Activity className="w-5 h-5" />
                  <span className="text-sm font-medium">Recent Case</span>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                <div className="space-y-4">
                  {emergencyTimeline.map((event, index) => (
                    <div key={index} className="flex items-center space-x-4 relative">
                      <div className="relative z-10">
                        <div className={`w-3 h-3 rounded-full ${
                          event.status === 'completed' ? 'bg-green-500' : 
                          event.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{event.event}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>{event.time}</span>
                          <span>•</span>
                          <span>Patient: {event.patientId}</span>
                          {event.type && <span>• {event.type}</span>}
                        </div>
                        {event.action && (
                          <p className="text-xs text-gray-600">Action: {event.action}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Medication Safety Timeline */}
            <div className="bg-white rounded-xl shadow-sm border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Medication Safety Audit</h3>
                <div className="flex items-center space-x-2 text-yellow-600">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm font-medium">Recent Alert</span>
                </div>
              </div>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                <div className="space-y-4">
                  {medicationTimeline.map((event, index) => (
                    <div key={index} className="flex items-center space-x-4 relative">
                      <div className="relative z-10">
                        <div className={`w-3 h-3 rounded-full ${
                          event.action === 'Blocked' ? 'bg-red-500' : 
                          event.action === 'Modified' ? 'bg-blue-500' : 'bg-green-500'
                        }`}></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{event.event}</p>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>{event.time}</span>
                          <span>•</span>
                          <span>Patient: {event.patientId}</span>
                          <span>•</span>
                          <span>Drugs: {event.drugs}</span>
                          <span>•</span>
                          <span>Risk: {event.risk}</span>
                        </div>
                        <p className="text-xs text-gray-600">Action: {event.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* System Access Logs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">System Access Logs</h3>
              <div className="flex items-center space-x-2 text-blue-600">
                <Eye className="w-5 h-5" />
                <span className="text-sm font-medium">Conceptual View</span>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Lock className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">All access logged and compliant with HIPAA</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-900">1,247</p>
                  <p className="text-xs text-blue-700">Access Requests Today</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-900">98.3%</p>
                  <p className="text-xs text-blue-700">Properly Authorized</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-900">21</p>
                  <p className="text-xs text-blue-700">Pending Review</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}