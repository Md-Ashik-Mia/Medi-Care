'use client';

export default function DoctorDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Doctor's Dashboard 👨‍⚕️</h2>
        <p className="mt-1 text-gray-600">Overview of your schedule and patients.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Today\'s Appointments', value: '8', icon: '📅', color: 'bg-blue-50 text-blue-600' },
          { label: 'Pending Requests', value: '3', icon: '⏳', color: 'bg-orange-50 text-orange-600' },
          { label: 'Total Patients', value: '124', icon: '👥', color: 'bg-green-50 text-green-600' },
          { label: 'Earnings', value: '$1.2k', icon: '💰', color: 'bg-purple-50 text-purple-600' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Today's Schedule */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">Today's Schedule</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View Calendar</button>
        </div>
        <div className="space-y-4">
          {[
            { patient: 'Alice Smith', time: '09:00 AM', type: 'Checkup', status: 'Confirmed' },
            { patient: 'Bob Jones', time: '10:30 AM', type: 'Follow-up', status: 'Confirmed' },
            { patient: 'Charlie Brown', time: '02:00 PM', type: 'Consultation', status: 'Pending' },
          ].map((apt, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-gray-100 p-4 transition-colors hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold">
                  {apt.patient.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{apt.patient}</h4>
                  <p className="text-sm text-gray-500">{apt.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-medium text-gray-800">{apt.time}</p>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <button className="rounded-lg border border-gray-200 p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600">
                  ⋮
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
