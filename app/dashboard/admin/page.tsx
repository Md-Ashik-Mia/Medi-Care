'use client';

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard 🛡️</h2>
        <p className="mt-1 text-gray-600">System overview and management.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Users', value: '1,234', icon: '👥', color: 'bg-blue-50 text-blue-600' },
          { label: 'Active Doctors', value: '45', icon: '👨‍⚕️', color: 'bg-green-50 text-green-600' },
          { label: 'Appointments Today', value: '156', icon: '📅', color: 'bg-purple-50 text-purple-600' },
          { label: 'Revenue', value: '$12.5k', icon: '💰', color: 'bg-orange-50 text-orange-600' },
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

      {/* Recent Activity */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h3 className="mb-6 text-lg font-bold text-gray-800">Recent System Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'New User Registered', user: 'John Doe', time: '2 mins ago', type: 'Patient' },
            { action: 'Appointment Booked', user: 'Alice Smith', time: '15 mins ago', type: 'Appointment' },
            { action: 'New Doctor Verified', user: 'Dr. Sarah Wilson', time: '1 hour ago', type: 'Doctor' },
            { action: 'Payment Processed', user: 'Bob Jones', time: '2 hours ago', type: 'Payment' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center gap-4 rounded-lg border border-gray-100 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                🔔
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{activity.action}</p>
                <p className="text-sm text-gray-500">{activity.user} • {activity.time}</p>
              </div>
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                {activity.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
