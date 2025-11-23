'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getToken } from '../lib/auth';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = getToken();

    if (token) {
      // User is logged in, check their role and redirect to appropriate dashboard
      const role = localStorage.getItem('role');

      if (role === 'doctor') {
        router.push('/dashboard/doctor');
      } else if (role === 'admin') {
        router.push('/dashboard/admin');
      } else {
        router.push('/dashboard/patient');
      }
    } else {
      // User is not logged in, redirect to login page
      router.push('/login');
    }
  }, [router]);

  // Show a loading state while redirecting
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="text-center">
        <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent"></div>
        <p className="text-white text-lg font-medium">Loading...</p>
      </div>
    </div>
  );
}
