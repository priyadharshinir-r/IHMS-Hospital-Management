'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  mockPregnancyCare, 
  pregnancyCases 
} from '@/data/mockData';
import { 
  Baby, 
  Calendar, 
  AlertTriangle, 
  Users, 
  Clock,
  Activity,
  TrendingUp,
  Heart,
  Stethoscope
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function PregnancyWomenCare() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Pregnancy trend data for the last 7 days
  const pregnancyTrend7Days = [
    { day: 'Mon', activeCases: 145, highRisk: 18, ancVisits: 12 },
    { day: 'Tue', activeCases: 148, highRisk: 20, ancVisits: 15 },
    { day: 'Wed', activeCases: 152, highRisk: 22, ancVisits: 18 },
    { day: 'Thu', activeCases: 149, highRisk: 19, ancVisits: 14 },
    { day: 'Fri', activeCases: 156, highRisk: 23, ancVisits: 20 },
    { day: 'Sat', activeCases: 142, highRisk: 17, ancVisits: 10 },
    { day: 'Sun', activeCases: 138, highRisk: 15, ancVisits: 8 },
  ];

  const emergencyAlerts = [
    {
      id: 'PRG-ALERT-001',
      patientId: 'PT-5001',
      type: 'Reduced Fetal Movement',
      severity: 'High',
      time: '2 hours ago',
      gestationalAge: '32 weeks',
      action: 'Immediate evaluation required'
    },
    {
      id: 'PRG-ALERT-002',
      patientId: 'PT-5002',
      type: 'Mild Bleeding',
      severity: 'Medium',
      time: '4 hours ago',
      gestationalAge: '28 weeks',
      action: 'Under observation'
    },
    {
      id: 'PRG-ALERT-003',
      patientId: 'PT-5003',
      type: 'High Blood Pressure',
      severity: 'High',
      time: '6 hours ago',
      gestationalAge: '35 weeks',
      action: 'Medication adjusted'
    },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pregnancy & Women Care</h1>
            <p className="text-gray-600">Maternal health monitoring</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <Baby className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-pink-900">{mockPregnancyCare.activeCases}</p>
                  <p className="text-sm text-pink-700">Active Pregnancy Cases</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-900">{mockPregnancyCare.highRiskCases}</p>
                  <p className="text-sm text-red-700">High-Risk Pregnancies</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900">{mockPregnancyCare.upcomingANCVisits}</p>
                  <p className="text-sm text-blue-700">ANC Visits Due This Week</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Heart className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-900">{mockPregnancyCare.emergencyAlerts}</p>
                  <p className="text-sm text-orange-700">Emergency Pregnancy SOS</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Alerts */}
          {emergencyAlerts.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-red-900">Emergency Pregnancy Alerts</h3>
                <div className="flex items-center space-x-2 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-sm font-medium">{emergencyAlerts.length} Active Alerts</span>
                </div>
              </div>
              <div className="space-y-3">
                {emergencyAlerts.map((alert) => (
                  <div key={alert.id} className="bg-white rounded-lg p-4 border border-red-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-900">{alert.id}</span>
                        <span className="text-xs text-gray-500">{alert.time}</span>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        alert.severity === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Patient</p>
                        <p className="text-sm font-medium text-gray-900">{alert.patientId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Alert Type</p>
                        <p className="text-sm font-medium text-gray-900">{alert.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Gestational Age</p>
                        <p className="text-sm font-medium text-gray-900">{alert.gestationalAge}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Action</p>
                        <p className="text-sm font-medium text-gray-900">{alert.action}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pregnancy Cases Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Pregnancy Cases</h3>
              <div className="flex items-center space-x-2 text-pink-600">
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium">{pregnancyCases.length} Active Cases</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Case ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Patient ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gestational Age
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Risk Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Next Appointment
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Doctor
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pregnancyCases.map((caseItem) => (
                    <tr key={caseItem.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {caseItem.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {caseItem.patientId}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {caseItem.gestationalAge}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          caseItem.riskStatus === 'High Risk' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {caseItem.riskStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {caseItem.nextAppointment}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {caseItem.doctor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pregnancy Trend Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pregnancy Trend (Last 7 Days)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pregnancyTrend7Days}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="activeCases" stroke="#EC4899" strokeWidth={2} name="Active Cases" />
                  <Line type="monotone" dataKey="highRisk" stroke="#EF4444" strokeWidth={2} name="High Risk" />
                  <Line type="monotone" dataKey="ancVisits" stroke="#3B82F6" strokeWidth={2} name="ANC Visits" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* High Risk Distribution */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Status Distribution</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">High Risk</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-red-600">{mockPregnancyCare.highRiskCases}</span>
                    <span className="text-sm text-gray-500">({Math.round((mockPregnancyCare.highRiskCases / mockPregnancyCare.activeCases) * 100)}%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">Normal Risk</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-green-600">{mockPregnancyCare.activeCases - mockPregnancyCare.highRiskCases}</span>
                    <span className="text-sm text-gray-500">({Math.round(((mockPregnancyCare.activeCases - mockPregnancyCare.highRiskCases) / mockPregnancyCare.activeCases) * 100)}%)</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-red-500 h-4 rounded-full" 
                    style={{ width: `${(mockPregnancyCare.highRiskCases / mockPregnancyCare.activeCases) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* ANC Visits Schedule */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming ANC Visits</h3>
              <div className="flex items-center space-x-2 text-blue-600">
                <Calendar className="w-5 h-5" />
                <span className="text-sm font-medium">{mockPregnancyCare.upcomingANCVisits} This Week</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pregnancyCases.slice(0, 6).map((caseItem) => (
                <div key={caseItem.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{caseItem.patientId}</span>
                    <span className="text-xs text-gray-500">{caseItem.nextAppointment}</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500">Gestational Age: {caseItem.gestationalAge}</p>
                    <p className="text-xs text-gray-500">Doctor: {caseItem.doctor}</p>
                    <p className="text-xs text-gray-500">Risk: {caseItem.riskStatus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}