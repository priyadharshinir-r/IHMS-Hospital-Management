'use client';

import React from 'react';
import { AccessibilityCare } from '@/types';
import { Users, Eye, Ear, HandHelping, Mic } from 'lucide-react';

interface AccessibilityCareOverviewProps {
  data: AccessibilityCare;
}

export default function AccessibilityCareOverview({ data }: AccessibilityCareOverviewProps) {
  const breakdownData = [
    { label: 'Visually Impaired', count: data.breakdown.visuallyImpaired, icon: Eye, color: 'bg-blue-100 text-blue-600' },
    { label: 'Hearing Impaired', count: data.breakdown.hearingImpaired, icon: Ear, color: 'bg-green-100 text-green-600' },
    { label: 'Motor Disabled', count: data.breakdown.motorDisabled, icon: HandHelping, color: 'bg-purple-100 text-purple-600' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Accessibility & Disabled Care</h3>
        <div className="p-2 bg-indigo-100 rounded-lg">
          <Users className="w-5 h-5 text-indigo-600" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Total Users */}
        <div className="text-center p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
          <p className="text-3xl font-bold text-gray-900 mb-2">{data.totalUsers}</p>
          <p className="text-sm text-gray-600">Total Disabled Users</p>
        </div>
        
        {/* Breakdown */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700 mb-2">User Breakdown</h4>
          {breakdownData.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.label} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-1.5 rounded-lg ${item.color}`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-gray-700">{item.label}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.count}</span>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Voice SOS Triggers */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Mic className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900">Voice-based SOS Triggers</p>
              <p className="text-xs text-blue-700">Emergency alerts activated via voice commands</p>
            </div>
          </div>
          <span className="text-2xl font-bold text-blue-900">{data.voiceSOSTriggers}</span>
        </div>
      </div>
      
      {/* CSR Impact Message */}
      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-800">
          <span className="font-medium">CSR Impact:</span> Providing inclusive healthcare access to {data.totalUsers} disabled patients demonstrates our commitment to healthcare equality and social responsibility.
        </p>
      </div>
    </div>
  );
}