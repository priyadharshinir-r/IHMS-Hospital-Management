'use client';

import React from 'react';
import { PregnancyCare } from '@/types';
import { Baby, AlertTriangle, Calendar, Users } from 'lucide-react';

interface PregnancyCareOverviewProps {
  data: PregnancyCare;
}

export default function PregnancyCareOverview({ data }: PregnancyCareOverviewProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Pregnancy & Women Health</h3>
        <div className="p-2 bg-pink-100 rounded-lg">
          <Baby className="w-5 h-5 text-pink-600" />
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <p className="text-2xl font-bold text-gray-900 mb-1">{data.activeCases}</p>
          <p className="text-sm text-gray-600">Active Cases</p>
        </div>
        
        <div className="text-center p-3 bg-red-50 rounded-lg">
          <p className="text-2xl font-bold text-red-600 mb-1">{data.highRiskCases}</p>
          <p className="text-sm text-gray-600">High Risk</p>
        </div>
        
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-blue-600 mb-1">{data.upcomingANCVisits}</p>
          <p className="text-sm text-gray-600">ANC Visits</p>
        </div>
        
        <div className="text-center p-3 bg-orange-50 rounded-lg">
          <p className="text-2xl font-bold text-orange-600 mb-1">{data.emergencyAlerts}</p>
          <p className="text-sm text-gray-600">Emergency Alerts</p>
        </div>
      </div>
      
      {data.emergencyAlerts > 0 && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2 text-red-800">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-medium">
              {data.emergencyAlerts} emergency alert{data.emergencyAlerts > 1 ? 's' : ''} require immediate attention
            </span>
          </div>
        </div>
      )}
    </div>
  );
}