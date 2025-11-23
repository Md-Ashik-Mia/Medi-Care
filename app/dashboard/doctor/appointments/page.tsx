'use client';

import { useState } from 'react';

export default function DoctorAppointmentsPage() {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'Alice Smith', date: '2023-11-24', time: '09:00 AM', type: 'Checkup', status: 'Confirmed' },
    { id: 2, patient: 'Bob Jones', date: '2023-11-24', time: '10:30 AM', type: 'Follow-up', status: 'Confirmed' },
    { id: 3, patient: 'Charlie Brown', date: '2023-11-24', time: '02:00 PM', type: 'Consultation', status: 'Pending' },
    { id: 4, patient: 'Diana Prince', date: '2023-11-25', time: '11:00 AM', type: 'Checkup', status: 'Pending' },
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Manage Appointments</h2>
        <p className="mt-1 text-gray-600">View and manage patient bookings.</p>
      </div>

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">Patient</th>
                <th className="px-6 py-3">Date & Time</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{apt.patient}</td>
                  <td className="px-6 py-4">
                    <div>{apt.date}</div>
                    <div className="text-xs text-gray-400">{apt.time}</div>
                  </td>
                  <td className="px-6 py-4">{apt.type}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                      apt.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                      apt.status === 'Cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {apt.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(apt.id, 'Confirmed')}
                            className="rounded bg-green-50 px-2 py-1 text-xs font-medium text-green-600 hover:bg-green-100"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => handleStatusChange(apt.id, 'Cancelled')}
                            className="rounded bg-red-50 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-100"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {apt.status === 'Confirmed' && (
                        <button
                          onClick={() => handleStatusChange(apt.id, 'Cancelled')}
                          className="text-red-600 hover:text-red-900"
                        >
                          Cancel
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
