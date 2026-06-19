import React from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import UserTable from '../../components/dashboard/UserTable';

export default function Users() {
  const registeredUsers = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'admin' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'customer' }
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader title="Identity Operations" description="Review application users, authorization tokens, and roles metadata schemas." />
      <UserTable users={registeredUsers} />
    </div>
  );
}