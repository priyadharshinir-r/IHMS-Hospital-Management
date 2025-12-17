'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import KPICards from '@/components/dashboard/KPICards';
import EmergencyTable from '@/components/dashboard/EmergencyTable';
import MedicationSafety from '@/components/dashboard/MedicationSafety';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  mockHospitalStats, 
  mockEmergencyCases, 
  mockMedicationAlerts, 
  mockPregnancyCare, 
  medicationAlerts7Days,
  opdTrend7Days,
  emergencyCasesByType
} from '@/data/mockData';
import { KPICard } from '@/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { AlertTriangle, Baby, Pill, TrendingUp, Users, BedDouble, Activity } from 'lucide-react';

export default function DashboardOverview() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Calculate ICU Occupancy %
  const totalBeds = mockHospitalStats.icuOccupancy + mockHospitalStats.bedAvailability.icu;
  const icuOccupancyPercent = totalBeds > 0 ? Math.round((mockHospitalStats.icuOccupancy / totalBeds) * 100) : 0;

  const kpiCards: KPICard[] = [
    {
      title: 'Today OPD Count',
      value: mockHospitalStats.opdVisitsToday,
      change: 12,
      changeType: 'increase',
      icon: 'Users',
      color: 'bg-blue-500',
    },
    {
      title: 'Current IPD Patients',
      value: mockHospitalStats.currentIPDPatients,
      change: -5,
      changeType: 'decrease',
      icon: 'BedDouble',
      color: 'bg-green-500',
    },
    {
      title: 'ICU Occupancy %',
      value: `${icuOccupancyPercent}%`,
      change: 8,
      changeType: 'increase',
      icon: 'Activity',
      color: 'bg-red-500',
    },
    {
      title: 'Active Emergency Cases',
      value: mockHospitalStats.emergencyCasesToday,
      change: 15,
      changeType: 'increase',
      icon: 'AlertTriangle',
      color: 'bg-orange-500',
    },
    {
      title: 'Medication Alerts Today',
      value: mockHospitalStats.medicationAlertsToday,
      change: -3,
      changeType: 'decrease',
      icon: 'Pill',
      color: 'bg-purple-500',
    },
  ];

  // Critical alerts for the alerts panel
  const criticalMedicationAlerts = mockMedicationAlerts.filter(alert => alert.riskLevel === 'CRITICAL');
  const highRiskPregnancyAlerts = mockPregnancyCare.emergencyAlerts;

  const emergencyTypeColors = {
    'ACCIDENT': '#DC2626',
    'STROKE': '#F59E0B', 
    'CHEST_PAIN': '#3B82F6',
    'PREGNANCY': '#EC4899',
    'OTHER': '#6B7280'
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Executive Overview</h1>
            <p className="text-gray-600">One-glance hospital status for MD</p>
          </div>

          {/* KPI Cards */}
          <KPICards cards={kpiCards} />

          {/* Emergency Snapshot Table */}
          {permissions?.canManageEmergency && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">Emergency Snapshot</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Case ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ETA
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hospital Unit
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {mockEmergencyCases.slice(0, 5).map((emergencyCase) => (
                      <tr key={emergencyCase.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {emergencyCase.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {emergencyCase.type.replace('_', ' ')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            emergencyCase.ambulanceStatus === 'REACHED' ? 'bg-green-100 text-green-800' :
                            emergencyCase.ambulanceStatus === 'EN_ROUTE' ? 'bg-yellow-100 text-yellow-800' :
                            emergencyCase.ambulanceStatus === 'TRANSPORTING' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {emergencyCase.ambulanceStatus.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {emergencyCase.eta} min
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {emergencyCase.destinationER}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* OPD Trend Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">OPD Trend (Last 7 Days)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={opdTrend7Days}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Emergency Cases by Type */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Emergency Cases by Type</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={emergencyCasesByType}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {emergencyCasesByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={emergencyTypeColors[entry.type as keyof typeof emergencyTypeColors]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {emergencyCasesByType.map((item) => (
                  <div key={item.type} className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: emergencyTypeColors[item.type as keyof typeof emergencyTypeColors] }}></div>
                    <span className="text-gray-600">{item.type.replace('_', ' ')}: {item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alerts Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Critical Medication Alerts */}
            {permissions?.canViewMedicationAlerts && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Critical Medication Alerts</h3>
                  <div className="flex items-center space-x-2 text-red-600">
                    <Pill className="w-5 h-5" />
                    <span className="text-sm font-medium">{criticalMedicationAlerts.length}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {criticalMedicationAlerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-red-900">{alert.id}</span>
                        <span className="text-xs text-red-700">{alert.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p className="text-sm text-red-800 mb-1">Patient: {alert.patientId}</p>
                      <p className="text-xs text-red-700">
                        Drugs: {alert.drugs.join(' + ')}
                      </p>
                      <p className="text-xs text-red-600 mt-1">
                        Action: {alert.actionTaken}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* High-Risk Pregnancy Alerts */}
            {user && ['MD_ADMIN', 'CEO_ADMIN', 'DOCTOR', 'NURSE', 'EMERGENCY_STAFF'].includes(user.role) && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">High-Risk Pregnancy Alerts</h3>
                  <div className="flex items-center space-x-2 text-pink-600">
                    <Baby className="w-5 h-5" />
                    <span className="text-sm font-medium">{highRiskPregnancyAlerts}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="p-3 bg-pink-50 border border-pink-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-pink-900">PRG-2024-001</span>
                      <span className="text-xs text-pink-700">2 hours ago</span>
                    </div>
                    <p className="text-sm text-pink-800 mb-1">Patient: PT-7845</p>
                    <p className="text-xs text-pink-700">
                      Gestational Age: 32 weeks
                    </p>
                    <p className="text-xs text-pink-600 mt-1">
                      Alert: Reduced fetal movement reported
                    </p>
                  </div>
                  {highRiskPregnancyAlerts > 1 && (
                    <div className="p-3 bg-pink-50 border border-pink-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-pink-900">PRG-2024-002</span>
                        <span className="text-xs text-pink-700">4 hours ago</span>
                      </div>
                      <p className="text-sm text-pink-800 mb-1">Patient: PT-7846</p>
                      <p className="text-xs text-pink-700">
                        Gestational Age: 28 weeks
                      </p>
                      <p className="text-xs text-pink-600 mt-1">
                        Alert: Mild bleeding reported
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}