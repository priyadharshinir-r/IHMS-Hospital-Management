'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  recentBills, 
  revenueByDepartment 
} from '@/data/mockData';
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  AlertTriangle,
  FileText,
  Calendar,
  Activity,
  Users
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function BillingFinance() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Calculate financial metrics
  const totalRevenue = revenueByDepartment.reduce((sum, dept) => sum + dept.revenue, 0);
  const todayRevenue = recentBills.reduce((sum, bill) => sum + bill.amount, 0);
  const pendingPayments = recentBills.filter(bill => bill.status === 'Pending').reduce((sum, bill) => sum + bill.amount, 0);
  const insuranceClaims = recentBills.filter(bill => bill.status === 'Insurance').reduce((sum, bill) => sum + bill.amount, 0);

  const departmentColors = {
    'Cardiology': '#3B82F6',
    'Neurology': '#10B981',
    'Orthopedics': '#F59E0B',
    'Pediatrics': '#EC4899',
    'Gynecology': '#8B5CF6',
    'ICU': '#EF4444',
  };

  const statusColors = {
    'Paid': '#10B981',
    'Pending': '#F59E0B',
    'Insurance': '#3B82F6',
  };

  // Revenue trend data
  const revenueTrend = [
    { month: 'Jan', revenue: 245000, opd: 145000, ipd: 100000 },
    { month: 'Feb', revenue: 268000, opd: 158000, ipd: 110000 },
    { month: 'Mar', revenue: 289000, opd: 172000, ipd: 117000 },
    { month: 'Apr', revenue: 276000, opd: 165000, ipd: 111000 },
    { month: 'May', revenue: 295000, opd: 178000, ipd: 117000 },
    { month: 'Jun', revenue: 312000, opd: 189000, ipd: 123000 },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Finance</h1>
            <p className="text-gray-600">High-level financial visibility (not accounting detail)</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-900">₹{todayRevenue.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-green-700">Revenue Today</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-900">₹{pendingPayments.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-yellow-700">Pending Payments</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900">{insuranceClaims}</p>
                  <p className="text-sm text-blue-700">Insurance Claims</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-900">₹{totalRevenue.toLocaleString('en-IN')}</p>
                  <p className="text-sm text-purple-700">Total Revenue</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Bills Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Bills</h3>
                <div className="flex items-center space-x-2 text-blue-600">
                  <CreditCard className="w-5 h-5" />
                  <span className="text-sm font-medium">{recentBills.length} Transactions</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Patient ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Department
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentBills.map((bill, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          {bill.patientId}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          ₹{bill.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            bill.status === 'Paid' ? 'bg-green-100 text-green-800' :
                            bill.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {bill.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {bill.date}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {bill.department}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Revenue by Department Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue by Department</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueByDepartment}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                  <Bar dataKey="revenue" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Revenue Trend */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend (Last 6 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
                <Bar dataKey="revenue" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* OPD vs IPD Revenue Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">OPD vs IPD Revenue Split</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">OPD Revenue</span>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">₹{Math.round(totalRevenue * 0.6).toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500">60%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">IPD Revenue</span>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">₹{Math.round(totalRevenue * 0.4).toLocaleString('en-IN')}</p>
                    <p className="text-xs text-gray-500">40%</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '40%' }}></div>
                </div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Total Revenue (6 months)</p>
                    <p className="text-lg font-bold text-gray-900">₹{revenueTrend.reduce((sum, item) => sum + item.revenue, 0).toLocaleString('en-IN')}</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Average Monthly Revenue</p>
                    <p className="text-lg font-bold text-gray-900">₹{Math.round(revenueTrend.reduce((sum, item) => sum + item.revenue, 0) / revenueTrend.length).toLocaleString('en-IN')}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Collection Rate</p>
                    <p className="text-lg font-bold text-green-600">94.2%</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-3">
                    <p className="text-xs text-gray-500">Insurance Coverage</p>
                    <p className="text-lg font-bold text-blue-600">68.5%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}