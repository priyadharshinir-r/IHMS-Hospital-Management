'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  labTestsOrdered, 
  criticalLabValues, 
  testVolumeByDepartment 
} from '@/data/mockData';
import { 
  TestTube, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Activity,
  TrendingUp,
  FileText,
  AlertCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function LaboratoryReports() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Calculate average turnaround time
  const averageTurnaroundTime = 45; // minutes
  const testsPending = labTestsOrdered.filter(test => test.status === 'Pending').length;
  const testsInProgress = labTestsOrdered.filter(test => test.status === 'In Progress').length;
  const testsCompleted = labTestsOrdered.filter(test => test.status === 'Completed').length;

  const departmentColors = {
    'Biochemistry': '#3B82F6',
    'Hematology': '#10B981',
    'Microbiology': '#F59E0B',
    'Pathology': '#8B5CF6',
    'Radiology': '#EF4444',
  };

  const statusColors = {
    'Pending': '#F59E0B',
    'In Progress': '#3B82F6',
    'Completed': '#10B981',
    'Critical': '#EF4444',
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Laboratory & Reports</h1>
            <p className="text-gray-600">Lab operations & turnaround monitoring</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TestTube className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900">{labTestsOrdered.length}</p>
                  <p className="text-sm text-blue-700">Tests Ordered Today</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-900">{testsPending}</p>
                  <p className="text-sm text-yellow-700">Reports Pending</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-900">{averageTurnaroundTime} min</p>
                  <p className="text-sm text-green-700">Avg Turnaround Time</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-900">{testVolumeByDepartment.reduce((sum, dept) => sum + dept.volume, 0)}</p>
                  <p className="text-sm text-purple-700">Total Test Volume</p>
                </div>
              </div>
            </div>
          </div>

          {/* Critical Lab Values Alert */}
          {criticalLabValues.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-red-900">Critical Lab Values Flagged</h3>
                <div className="flex items-center space-x-2 text-red-600">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-sm font-medium">{criticalLabValues.length} Critical Values</span>
                </div>
              </div>
              <div className="space-y-3">
                {criticalLabValues.map((value, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-red-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-900">Patient: {value.patientId}</span>
                        <span className="text-xs text-gray-500">{value.time}</span>
                      </div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Critical
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Test</p>
                        <p className="text-sm font-medium text-gray-900">{value.test}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Result</p>
                        <p className="text-sm font-medium text-red-600">{value.value}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Normal Range</p>
                        <p className="text-sm font-medium text-gray-600">{value.normal}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Reports Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Pending Reports</h3>
                <div className="flex items-center space-x-2 text-blue-600">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-medium">{testsPending} Pending</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Test
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Patient ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time Elapsed
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {labTestsOrdered.filter(test => test.status === 'Pending').map((test, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {test.test}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {test.patientId}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {test.time}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            Pending
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Test Volume by Department Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Volume by Department</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={testVolumeByDepartment}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="volume" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Test Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Status Distribution</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Pending', value: testsPending, fill: statusColors.Pending },
                        { name: 'In Progress', value: testsInProgress, fill: statusColors['In Progress'] },
                        { name: 'Completed', value: testsCompleted, fill: statusColors.Completed },
                        { name: 'Critical', value: criticalLabValues.length, fill: statusColors.Critical },
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {[
                        <Cell key="cell-0" fill={statusColors.Pending} />,
                        <Cell key="cell-1" fill={statusColors['In Progress']} />,
                        <Cell key="cell-2" fill={statusColors.Completed} />,
                        <Cell key="cell-3" fill={statusColors.Critical} />,
                      ]}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-600">Pending</span>
                  </div>
                  <span className="font-medium">{testsPending}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-gray-600">In Progress</span>
                  </div>
                  <span className="font-medium">{testsInProgress}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-600">Completed</span>
                  </div>
                  <span className="font-medium">{testsCompleted}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-gray-600">Critical</span>
                  </div>
                  <span className="font-medium">{criticalLabValues.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}