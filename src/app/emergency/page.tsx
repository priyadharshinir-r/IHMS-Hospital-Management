'use client';

import React, { useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { EmergencyCase } from '@/types';
import { mockEmergencyCases } from '@/data/mockData';
import { 
  Car, 
  Clock, 
  MapPin, 
  Smartphone, 
  Mic, 
  Watch,
  AlertTriangle,
  CheckCircle,
  User,
  Activity,
  Filter,
  Search
} from 'lucide-react';

export default function EmergencyManagement() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCases = mockEmergencyCases.filter(emergencyCase => {
    const matchesFilter = selectedFilter === 'all' || emergencyCase.priority.toLowerCase() === selectedFilter;
    const matchesSearch = emergencyCase.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emergencyCase.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emergencyCase.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTimelineSteps = (emergencyCase: EmergencyCase) => {
    const steps = [
      { 
        status: 'SOS Triggered', 
        time: emergencyCase.timestamp, 
        completed: true,
        icon: emergencyCase.sosSource === 'APP' ? Smartphone : emergencyCase.sosSource === 'VOICE' ? Mic : Watch
      },
      { 
        status: 'Ambulance Assigned', 
        time: new Date(emergencyCase.timestamp.getTime() + 2 * 60000), 
        completed: ['ASSIGNED', 'EN_ROUTE', 'REACHED', 'TRANSPORTING'].includes(emergencyCase.ambulanceStatus),
        icon: Car
      },
      { 
        status: 'Ambulance En Route', 
        time: new Date(emergencyCase.timestamp.getTime() + 5 * 60000), 
        completed: ['EN_ROUTE', 'REACHED', 'TRANSPORTING'].includes(emergencyCase.ambulanceStatus),
        icon: Activity
      },
      { 
        status: 'Reached Patient', 
        time: new Date(emergencyCase.timestamp.getTime() + (emergencyCase.eta - 2) * 60000), 
        completed: ['REACHED', 'TRANSPORTING'].includes(emergencyCase.ambulanceStatus),
        icon: CheckCircle
      },
      { 
        status: 'Transporting to Hospital', 
        time: new Date(emergencyCase.timestamp.getTime() + emergencyCase.eta * 60000), 
        completed: emergencyCase.ambulanceStatus === 'TRANSPORTING',
        icon: Car
      },
      { 
        status: 'ER Arrival', 
        time: new Date(emergencyCase.timestamp.getTime() + (emergencyCase.eta + 10) * 60000), 
        completed: false,
        icon: MapPin
      },
    ];

    return steps;
  };

  const statusColors = {
    ASSIGNED: 'bg-blue-100 text-blue-800',
    EN_ROUTE: 'bg-yellow-100 text-yellow-800',
    REACHED: 'bg-green-100 text-green-800',
    TRANSPORTING: 'bg-purple-100 text-purple-800',
  };

  const priorityColors = {
    HIGH: 'bg-red-100 text-red-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    LOW: 'bg-green-100 text-green-800',
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Emergency Management Center</h1>
          <p className="text-gray-600">Real-time emergency response coordination and monitoring</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{mockEmergencyCases.length}</p>
                <p className="text-sm text-gray-600">Active Cases</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Car className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockEmergencyCases.filter(c => c.ambulanceStatus === 'EN_ROUTE').length}
                </p>
                <p className="text-sm text-gray-600">Ambulances En Route</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">12 min</p>
                <p className="text-sm text-gray-600">Avg Response Time</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {mockEmergencyCases.filter(c => c.ambulanceStatus === 'REACHED' || c.ambulanceStatus === 'TRANSPORTING').length}
                </p>
                <p className="text-sm text-gray-600">Patients Reached</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filter by Priority:</span>
              <div className="flex space-x-2">
                {['all', 'high', 'medium', 'low'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      selectedFilter === filter
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search by case ID, patient ID, or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Emergency Cases List */}
        <div className="space-y-4">
          {filteredCases.map((emergencyCase) => (
            <div key={emergencyCase.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              {/* Case Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{emergencyCase.id}</h3>
                    <p className="text-sm text-gray-600">Patient: {emergencyCase.patientId}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${priorityColors[emergencyCase.priority]}`}>
                      {emergencyCase.priority} PRIORITY
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColors[emergencyCase.ambulanceStatus]}`}>
                      {emergencyCase.ambulanceStatus.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Emergency Type</p>
                  <p className="font-medium text-gray-900">{emergencyCase.type.replace('_', ' ')}</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Response Timeline</h4>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
                  <div className="space-y-3">
                    {getTimelineSteps(emergencyCase).map((step, index) => {
                      const StepIcon = step.icon;
                      return (
                        <div key={index} className="flex items-center space-x-3">
                          <div className={`relative z-10 p-2 rounded-full ${
                            step.completed ? 'bg-green-100' : 'bg-gray-100'
                          }`}>
                            <StepIcon className={`w-4 h-4 ${
                              step.completed ? 'text-green-600' : 'text-gray-400'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${
                              step.completed ? 'text-gray-900' : 'text-gray-500'
                            }`}>
                              {step.status}
                            </p>
                            <p className="text-xs text-gray-500">
                              {step.time.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Case Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <Car className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">ETA</p>
                    <p className="text-sm font-medium text-gray-900">{emergencyCase.eta} minutes</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">Destination</p>
                    <p className="text-sm font-medium text-gray-900">{emergencyCase.destinationER}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500">SOS Source</p>
                    <p className="text-sm font-medium text-gray-900">{emergencyCase.sosSource}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}