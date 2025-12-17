'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  systemUsers 
} from '@/data/mockData';
import { 
  Settings, 
  Users, 
  Shield, 
  Bell, 
  Database, 
  Globe,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Edit,
  Trash2,
  Plus
} from 'lucide-react';

export default function SettingsUsers() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeTab, setActiveTab] = useState('users');

  const emergencyThresholds = {
    responseTimeTarget: 15, // minutes
    ambulanceDeploymentTime: 5, // minutes
    icuBedAlertLevel: 80, // percentage
    highRiskAlertThreshold: 3, // count
  };

  const medicationRules = {
    criticalDrugInteraction: 'block',
    highRiskInteraction: 'require_override',
    mediumRiskInteraction: 'warn',
    lowRiskInteraction: 'log_only',
  };

  const accessibilitySettings = {
    voiceCommandEnabled: true,
    highContrastMode: true,
    screenReaderEnabled: true,
    fontSize: 'medium',
    colorBlindMode: false,
  };

  const roleColors: Record<string, string> = {
    'MD_ADMIN': 'bg-purple-100 text-purple-800',
    'CEO_ADMIN': 'bg-indigo-100 text-indigo-800',
    'DOCTOR': 'bg-blue-100 text-blue-800',
    'NURSE': 'bg-green-100 text-green-800',
    'PHARMACIST': 'bg-yellow-100 text-yellow-800',
    'LAB_TECHNICIAN': 'bg-pink-100 text-pink-800',
    'RECEPTIONIST': 'bg-gray-100 text-gray-800',
    'BILLING_STAFF': 'bg-orange-100 text-orange-800',
    'EMERGENCY_STAFF': 'bg-red-100 text-red-800',
    'IT_ADMIN': 'bg-cyan-100 text-cyan-800',
    'QUALITY_AUDITOR': 'bg-teal-100 text-teal-800',
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings & Users</h1>
            <p className="text-gray-600">Administration & access control</p>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('users')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Users
              </button>
              {permissions?.canManageUsers && (
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'settings'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Settings
                </button>
              )}
            </nav>
          </div>

          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* User Management Header */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">User Roles</h3>
                  {permissions?.canManageUsers && (
                    <button
                      onClick={() => setShowAddUserModal(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span className="text-sm font-medium">Add User</span>
                    </button>
                  )}
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Department
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Last Login
                        </th>
                        {permissions?.canManageUsers && (
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {systemUsers.map((systemUser) => (
                        <tr key={systemUser.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-gray-600" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">{systemUser.name}</p>
                                <p className="text-xs text-gray-500">{systemUser.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleColors[systemUser.role as keyof typeof roleColors]}`}>
                              {systemUser.role.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {systemUser.department}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              systemUser.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                            }`}>
                              {systemUser.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {systemUser.lastLogin}
                          </td>
                          {permissions?.canManageUsers && (
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <div className="flex items-center space-x-2">
                                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                                  <Edit className="w-4 h-4 text-gray-600" />
                                </button>
                                <button className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                                  <Trash2 className="w-4 h-4 text-gray-600" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'settings' && permissions?.canManageUsers && (
            <div className="space-y-6">
              {/* Emergency Thresholds */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Emergency Thresholds</h3>
                  <div className="flex items-center space-x-2 text-orange-600">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="text-sm font-medium">Critical Settings</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Response Time Target
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={emergencyThresholds.responseTimeTarget}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-500">minutes</span>
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ambulance Deployment Time
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={emergencyThresholds.ambulanceDeploymentTime}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-500">minutes</span>
                    </div>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ICU Bed Alert Level
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        value={emergencyThresholds.icuBedAlertLevel}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-500">%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medication Alert Rules */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Medication Alert Severity Rules</h3>
                  <div className="flex items-center space-x-2 text-yellow-600">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm font-medium">Safety Configuration</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Critical Drug Interactions
                    </label>
                    <select
                      value={medicationRules.criticalDrugInteraction}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="block">Block Automatically</option>
                      <option value="require_override">Require Doctor Override</option>
                      <option value="warn">Warn Only</option>
                      <option value="log_only">Log Only</option>
                    </select>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      High Risk Interactions
                    </label>
                    <select
                      value={medicationRules.highRiskInteraction}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="block">Block Automatically</option>
                      <option value="require_override">Require Doctor Override</option>
                      <option value="warn">Warn Only</option>
                      <option value="log_only">Log Only</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Accessibility Settings */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Accessibility Preferences</h3>
                  <div className="flex items-center space-x-2 text-blue-600">
                    <Accessibility className="w-5 h-5" />
                    <span className="text-sm font-medium">Inclusivity Focus</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Voice Commands</label>
                      <button
                        onClick={() => {
                          accessibilitySettings.voiceCommandEnabled = !accessibilitySettings.voiceCommandEnabled;
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          accessibilitySettings.voiceCommandEnabled ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className="sr-only">Toggle voice commands</span>
                        <div className={`absolute inset-0 rounded-full transition-transform ${
                          accessibilitySettings.voiceCommandEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}>
                          <div className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${
                            accessibilitySettings.voiceCommandEnabled ? 'translate-x-0' : 'translate-x-5'
                          }`}></div>
                        </div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">High Contrast Mode</label>
                      <button
                        onClick={() => {
                          accessibilitySettings.highContrastMode = !accessibilitySettings.highContrastMode;
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          accessibilitySettings.highContrastMode ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className="sr-only">Toggle high contrast mode</span>
                        <div className={`absolute inset-0 rounded-full transition-transform ${
                          accessibilitySettings.highContrastMode ? 'translate-x-5' : 'translate-x-0'
                        }`}>
                          <div className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${
                            accessibilitySettings.highContrastMode ? 'translate-x-0' : 'translate-x-5'
                          }`}></div>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Screen Reader Support</label>
                      <button
                        onClick={() => {
                          accessibilitySettings.screenReaderEnabled = !accessibilitySettings.screenReaderEnabled;
                        }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          accessibilitySettings.screenReaderEnabled ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className="sr-only">Toggle screen reader support</span>
                        <div className={`absolute inset-0 rounded-full transition-transform ${
                          accessibilitySettings.screenReaderEnabled ? 'translate-x-5' : 'translate-x-0'
                        }`}>
                          <div className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${
                            accessibilitySettings.screenReaderEnabled ? 'translate-x-0' : 'translate-x-5'
                          }`}></div>
                        </div>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Font Size</label>
                      <select
                        value={accessibilitySettings.fontSize}
                        onChange={(e) => {
                          accessibilitySettings.fontSize = e.target.value;
                        }}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="small">Small</option>
                        <option value="medium">Medium</option>
                        <option value="large">Large</option>
                        <option value="extra-large">Extra Large</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}