'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { getRolePermissions } from '@/utils/permissions';
import { 
  mockAccessibilityCare 
} from '@/data/mockData';
import { 
  Users, 
  Eye, 
  Ear, 
  HandHelping, 
  Mic, 
  Volume2,
  Accessibility,
  Heart,
  TrendingUp,
  Award
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AccessibilityDisabledCare() {
  const { user } = useAuth();
  const permissions = user ? getRolePermissions(user.role) : null;

  // Accessibility usage trends
  const usageTrends = [
    { month: 'Jan', voiceCommands: 45, oneTapSOS: 23, screenReader: 67, totalUsers: 75 },
    { month: 'Feb', voiceCommands: 52, oneTapSOS: 28, screenReader: 72, totalUsers: 82 },
    { month: 'Mar', voiceCommands: 48, oneTapSOS: 31, screenReader: 78, totalUsers: 88 },
    { month: 'Apr', voiceCommands: 58, oneTapSOS: 35, screenReader: 85, totalUsers: 95 },
    { month: 'May', voiceCommands: 62, oneTapSOS: 42, screenReader: 92, totalUsers: 103 },
    { month: 'Jun', voiceCommands: 55, oneTapSOS: 38, screenReader: 88, totalUsers: 98 },
  ];

  const breakdownColors = {
    'Visually Impaired': '#3B82F6',
    'Hearing Impaired': '#10B981',
    'Motor Disabled': '#8B5CF6',
  };

  const accessibilityFeatures = [
    {
      icon: Mic,
      title: 'Voice Commands',
      description: 'Control app using voice commands',
      usage: mockAccessibilityCare.voiceSOSTriggers,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: Volume2,
      title: 'Audio Descriptions',
      description: 'Screen reader support for all content',
      usage: mockAccessibilityCare.breakdown.visuallyImpaired,
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: Eye,
      title: 'High Contrast Mode',
      description: 'Enhanced visibility options',
      usage: mockAccessibilityCare.breakdown.visuallyImpaired,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: HandHelping,
      title: 'One-Tap SOS',
      description: 'Emergency assistance with single tap',
      usage: mockAccessibilityCare.voiceSOSTriggers,
      color: 'bg-red-100 text-red-600'
    },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Accessibility & Disabled Care</h1>
            <p className="text-gray-600">Inclusivity & CSR impact</p>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Users className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-indigo-900">{mockAccessibilityCare.totalUsers}</p>
                  <p className="text-sm text-indigo-700">Total Disabled Users</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Mic className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-900">{mockAccessibilityCare.voiceSOSTriggers}</p>
                  <p className="text-sm text-blue-700">Voice-based SOS Triggers</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Eye className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-900">{mockAccessibilityCare.breakdown.visuallyImpaired}</p>
                  <p className="text-sm text-green-700">Visually Impaired</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <HandHelping className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-purple-900">{mockAccessibilityCare.breakdown.motorDisabled}</p>
                  <p className="text-sm text-purple-700">Motor Disabled</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">User Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Visually Impaired', value: mockAccessibilityCare.breakdown.visuallyImpaired },
                      { name: 'Hearing Impaired', value: mockAccessibilityCare.breakdown.hearingImpaired },
                      { name: 'Motor Disabled', value: mockAccessibilityCare.breakdown.motorDisabled },
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill={breakdownColors['Visually Impaired']} />
                    <Cell fill={breakdownColors['Hearing Impaired']} />
                    <Cell fill={breakdownColors['Motor Disabled']} />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-1 gap-2 mt-4">
                {Object.entries(mockAccessibilityCare.breakdown).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: breakdownColors[type as keyof typeof breakdownColors] }}></div>
                      <span className="text-gray-600">{type.replace('Impaired', '')}</span>
                    </div>
                    <span className="font-medium">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessibility Features */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessibility Features</h3>
              <div className="space-y-4">
                {accessibilityFeatures.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${feature.color}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">{feature.title}</h4>
                          <p className="text-xs text-gray-600">{feature.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-gray-900">{feature.usage}</p>
                          <p className="text-xs text-gray-500">users</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Usage Metrics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Metrics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="voiceCommands" fill="#3B82F6" name="Voice Commands" />
                <Bar dataKey="oneTapSOS" fill="#EF4444" name="One-Tap SOS" />
                <Bar dataKey="screenReader" fill="#10B981" name="Screen Reader" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* CSR Impact Message */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-white rounded-lg shadow-sm">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">CSR Impact</h3>
            </div>
            <div className="space-y-3">
              <p className="text-gray-700 leading-relaxed">
                Providing inclusive healthcare access to <span className="font-semibold text-gray-900">{mockAccessibilityCare.totalUsers} disabled patients</span> demonstrates our commitment to healthcare equality and social responsibility.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{mockAccessibilityCare.totalUsers}</p>
                  <p className="text-xs text-gray-600">Total Lives Impacted</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">{mockAccessibilityCare.voiceSOSTriggers}</p>
                  <p className="text-xs text-gray-600">Emergency Responses</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-purple-600">100%</p>
                  <p className="text-xs text-gray-600">Accessibility Compliance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Accessibility Standards */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Accessibility Standards</h3>
              <div className="flex items-center space-x-2 text-green-600">
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">WCAG 2.1 AA Compliant</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Screen Reader Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Keyboard Navigation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">High Contrast Mode</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Voice Commands</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">One-Tap Emergency</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Multi-language Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Text-to-Speech</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Adjustable Text Size</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}