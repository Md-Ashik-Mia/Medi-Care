'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getToken, removeToken } from '../../lib/auth';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const [role, setRole] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push('/login');
    }
    setRole(localStorage.getItem('role'));
    setUserName(localStorage.getItem('userName'));
  }, [router]);

  const handleLogout = () => {
    removeToken();
    localStorage.removeItem('role');
    localStorage.removeItem('userName');
    router.push('/login');
  };

  const getMenuItems = () => {
    if (role === 'admin') {
      return [
        { name: 'Overview', href: '/dashboard/admin', icon: '🏠' },
        { name: 'Users', href: '/dashboard/admin/users', icon: '👥' },
        { name: 'Settings', href: '/dashboard/admin/settings', icon: '⚙️' },
      ];
    }
    if (role === 'doctor') {
      return [
        { name: 'Overview', href: '/dashboard/doctor', icon: '🏠' },
        { name: 'Appointments', href: '/dashboard/doctor/appointments', icon: '📅' },
        { name: 'My Patients', href: '/dashboard/doctor/patients', icon: '👥' },
        { name: 'Availability', href: '/dashboard/doctor/availability', icon: '⏰' },
      ];
    }
    // Default to patient
    return [
      { name: 'Overview', href: '/dashboard/patient', icon: '🏠' },
      { name: 'Find Doctors', href: '/dashboard/patient/doctors', icon: '👨‍⚕️' },
      { name: 'My Appointments', href: '/dashboard/patient/appointments', icon: '📅' },
      { name: 'Medical History', href: '/dashboard/patient/history', icon: '📋' },
      { name: 'Chat', href: '/dashboard/chat', icon: '💬' },
      { name: 'Payments', href: '/dashboard/payment', icon: '💳' },
      { name: 'Ambulance', href: '/dashboard/ambulance', icon: '🚑' },
    ];
  };

  const menuItems = getMenuItems();

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:relative lg:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-20 items-center justify-center border-b border-gray-100 px-8">
            <h1 className="text-2xl font-bold text-indigo-600">MediCare</h1>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-600'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="text-xl">{item.icon}</span>
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-gray-100 p-4">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              <span className="text-xl">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-20 items-center justify-between bg-white px-8 shadow-sm lg:justify-end">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            ☰
          </button>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
