'use client';

import { useState } from 'react';

export default function UserManagementPage() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Patient', status: 'Active' },
    { id: 2, name: 'Dr. Sarah Wilson', email: 'sarah@hospital.com', role: 'Doctor', status: 'Active' },
    { id: 3, name: 'Alice Smith', email: 'alice@example.com', role: 'Patient', status: 'Inactive' },
    { id: 4, name: 'Bob Jones', email: 'bob@example.com', role: 'Patient', status: 'Banned' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setUsers(users.map(user =>
      user.id === id ? { ...user, status: newStatus } : user
    ));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
        <p className="mt-1 text-gray-600">Manage system users and their roles.</p>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                      user.role === 'Doctor' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                      user.status === 'Active' ? 'bg-green-100 text-green-800' :
                      user.status === 'Banned' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {user.status !== 'Banned' ? (
                        <button
                          onClick={() => handleStatusChange(user.id, 'Banned')}
                          className="text-red-600 hover:text-red-900"
                        >
                          Ban User
                        </button>
                      ) : (
                        <button
                          onClick={() => handleStatusChange(user.id, 'Active')}
                          className="text-green-600 hover:text-green-900"
                        >
                          Unban
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
