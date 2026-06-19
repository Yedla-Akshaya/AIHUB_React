import React from 'react';

export default function UserTable({ users = [] }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-gray-100 shadow-sm">
      <table className="w-full text-left text-sm text-gray-500">
        <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-700 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4">User</th>
            <th className="px-6 py-4">Email Address</th>
            <th className="px-6 py-4">Role</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-gray-900 font-medium">{user.name}</td>
              <td className="px-6 py-4">{user.email}</td>
              <td className="px-6 py-4 capitalize">{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}