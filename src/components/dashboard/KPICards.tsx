'use client';

import React from 'react';
import { KPICard } from '@/types';
import { 
  Users, 
  BedDouble, 
  Activity, 
  AlertTriangle, 
  Pill, 
  Clock,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface KPICardsProps {
  cards: KPICard[];
}

const iconMap = {
  Users,
  BedDouble,
  Activity,
  AlertTriangle,
  Pill,
  Clock,
};

export default function KPICards({ cards }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {cards.map((card, index) => {
        const IconComponent = iconMap[card.icon as keyof typeof iconMap];
        return (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${card.color}`}>
                <IconComponent className="w-5 h-5 text-white" />
              </div>
              {card.change !== undefined && (
                <div className={`flex items-center text-xs font-medium ${
                  card.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {card.changeType === 'increase' ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {card.change}%
                </div>
              )}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
            <p className="text-sm text-gray-600">{card.title}</p>
          </div>
        );
      })}
    </div>
  );
}