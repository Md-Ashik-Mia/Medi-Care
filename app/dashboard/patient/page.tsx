'use client';

export default function PatientDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Good Morning, John! 👋</h2>
        <p className="mt-1 text-gray-600">Here's what's happening with your health today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Upcoming Appointments', value: '2', icon: '📅', color: 'bg-blue-50 text-blue-600' },
          { label: 'Prescriptions', value: '4', icon: '💊', color: 'bg-green-50 text-green-600' },
          { label: 'Test Results', value: '1', icon: '🔬', color: 'bg-purple-50 text-purple-600' },
          { label: 'Messages', value: '3', icon: '💬', color: 'bg-orange-50 text-orange-600' },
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

      {/* Recent Activity & Upcoming */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800">Upcoming Appointments</h3>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { doctor: 'Dr. Sarah Wilson', type: 'Cardiology', date: 'Today, 2:00 PM', image: '👩‍⚕️' },
              { doctor: 'Dr. James Chen', type: 'General Checkup', date: 'Tomorrow, 10:00 AM', image: '👨‍⚕️' },
            ].map((apt, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg border border-gray-100 p-4 transition-colors hover:bg-gray-50">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-2xl">
                  {apt.image}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{apt.doctor}</h4>
                  <p className="text-sm text-gray-500">{apt.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-indigo-600">{apt.date}</p>
                  <button className="mt-1 text-xs font-medium text-gray-400 hover:text-red-500">Cancel</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Tips */}
        <div className="rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-white shadow-lg">
          <h3 className="mb-4 text-lg font-bold">Daily Health Tip 💡</h3>
          <p className="mb-6 text-indigo-100">
            "Drinking enough water is crucial for your health. Aim for 8 glasses a day to stay hydrated and maintain energy levels."
          </p>
          <button className="rounded-lg bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30">
            Read More Tips
          </button>
        </div>
      </div>
    </div>
  );
}
