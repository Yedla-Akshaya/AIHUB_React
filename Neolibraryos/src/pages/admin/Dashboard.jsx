import React from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import StatsCard from '../../components/dashboard/StatsCard';
import SalesChart from '../../components/dashboard/SalesChart';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <DashboardHeader title="Operations Portal" description="Comprehensive tracking dashboard for financial metrics and stock levels." />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard title="Gross Earnings" value="$14,840.00" change="12.3% from past interval" isPositive={true} />
        <StatsCard title="Dispatched Orders" value="238 units" change="3.1% reduction parameter" isPositive={false} />
        <StatsCard title="New Signups" value="48 profiles" change="22.1% spike velocity" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between">
          <h5 className="font-bold text-gray-700 text-sm">Active System Health</h5>
          <p className="text-xs text-gray-400 mt-2">All integrated structural hooks to external database services are communicating nominally.</p>
          <div className="h-2 w-full bg-green-500 rounded-full mt-4"></div>
        </div>
      </div>
    </div>
  );
}