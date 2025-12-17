'use client';

import React from 'react';
import { HospitalStats } from '@/types';
import { Users, Clock, BedDouble, Calendar } from 'lucide-react';

interface OperationsOverviewProps {
  stats: HospitalStats;
}

export default function OperationsOverview({ stats }: OperationsOverviewProps) {
  const bedOccupancyRate = ((stats.currentIPDPatients / (stats.currentIPDPatients + stats.bedAvailability.general)) * 100).toFixed(1);
  const icuOccupancyRate = ((stats.icuOccupancy / (stats.icuOccupancy + stats.bedAvailability.icu)) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Doctors on Duty</h3>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">{stats.doctorsOnDuty}</p>
        <p className="text-sm text-gray-600">Across all departments</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-yellow-100 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Avg Waiting Time</h3>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">{stats.avgWaitingTime} min</p>
        <p className="text-sm text-gray-600">OPD average wait time</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <BedDouble className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Bed Availability</h3>
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">General Ward</span>
              <span className="font-medium">{stats.bedAvailability.general} available</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${bedOccupancyRate}%` }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">ICU</span>
              <span className="font-medium">{stats.bedAvailability.icu} available</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full" 
                style={{ width: `${icuOccupancyRate}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-purple-100 rounded-lg">
            <Calendar className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Planned Discharges</h3>
        </div>
        <p className="text-2xl font-bold text-gray-900 mb-1">{stats.dischargesPlanned}</p>
        <p className="text-sm text-gray-600">Scheduled for today</p>
      </div>
    </div>
  );
}