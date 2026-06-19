import React from 'react';

export default function StatsCard({ title, value, icon, change, isPositive }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        {change && (
          <span className={`text-xs font-medium mt-1 inline-block ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
      {icon && <div className="text-2xl opacity-40">{icon}</div>}
    </div>
  );
}