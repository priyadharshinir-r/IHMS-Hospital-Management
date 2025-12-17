'use client';

import React from 'react';
import { MedicationAlert } from '@/types';
import { AlertTriangle, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface MedicationSafetyProps {
  alerts: MedicationAlert[];
  chartData: Array<{ day: string; critical: number; high: number; medium: number; low: number }>;
}

const riskColors = {
  CRITICAL: '#DC2626',
  HIGH: '#F59E0B',
  MEDIUM: '#3B82F6',
  LOW: '#10B981',
};

const actionColors = {
  BLOCKED: '#DC2626',
  OVERRIDDEN: '#F59E0B',
  MODIFIED: '#3B82F6',
};

export default function MedicationSafety({ alerts, chartData }: MedicationSafetyProps) {
  const riskLevelCounts = alerts.reduce((acc, alert) => {
    acc[alert.riskLevel] = (acc[alert.riskLevel] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(riskLevelCounts).map(([level, count]) => ({
    name: level,
    value: count,
    color: riskColors[level as keyof typeof riskColors],
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Alerts Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Medication Alerts</h3>
          <div className="flex items-center space-x-2 text-sm text-red-600">
            <AlertTriangle className="w-4 h-4" />
            <span>{alerts.length} Today</span>
          </div>
        </div>
        
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {alerts.map((alert) => (
            <div key={alert.id} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${riskColors[alert.riskLevel]} bg-opacity-10 text-${alert.riskLevel.toLowerCase()}-800`}>
                    {alert.riskLevel}
                  </span>
                  <span className="text-xs text-gray-500">{alert.id}</span>
                </div>
                <div className="flex items-center space-x-1">
                  {alert.actionTaken === 'BLOCKED' && <Shield className="w-4 h-4 text-red-500" />}
                  {alert.actionTaken === 'OVERRIDDEN' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                  {alert.actionTaken === 'MODIFIED' && <CheckCircle className="w-4 h-4 text-blue-500" />}
                </div>
              </div>
              
              <div className="text-sm">
                <p className="font-medium text-gray-900 mb-1">Patient: {alert.patientId}</p>
                <p className="text-gray-600 mb-2">
                  Drugs: {alert.drugs.join(' + ')}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Action: {alert.actionTaken}</span>
                  <span>Dr: {alert.doctorId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Charts */}
      <div className="space-y-6">
        {/* Severity Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alert Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center space-x-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-gray-600">{item.name}: {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Day Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">7-Day Alert Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="critical" stackId="a" fill={riskColors.CRITICAL} />
              <Bar dataKey="high" stackId="a" fill={riskColors.HIGH} />
              <Bar dataKey="medium" stackId="a" fill={riskColors.MEDIUM} />
              <Bar dataKey="low" stackId="a" fill={riskColors.LOW} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}