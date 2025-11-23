'use client';

import { useState } from 'react';

export default function AmbulancePage() {
  const [requestStatus, setRequestStatus] = useState<'idle' | 'requesting' | 'dispatched'>('idle');
  const [location, setLocation] = useState('');

  const handleRequest = () => {
    setRequestStatus('requesting');
    // Simulate API call
    setTimeout(() => {
      setRequestStatus('dispatched');
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Ambulance Service 🚑</h2>
        <p className="mt-1 text-gray-600">Emergency medical transport request.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Request Form */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-bold text-gray-800">Request Ambulance</h3>

          {requestStatus === 'dispatched' ? (
            <div className="rounded-lg bg-green-50 p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">
                ✅
              </div>
              <h4 className="text-xl font-bold text-green-800">Ambulance Dispatched!</h4>
              <p className="mt-2 text-green-600">Help is on the way. Estimated arrival: 10 mins.</p>
              <div className="mt-6">
                <p className="text-sm font-medium text-gray-500">Driver: Mike Johnson</p>
                <p className="text-sm font-medium text-gray-500">Vehicle: AMB-2023</p>
                <button
                  onClick={() => setRequestStatus('idle')}
                  className="mt-4 text-sm text-indigo-600 hover:text-indigo-500"
                >
                  Make another request
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Pickup Location</label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter address or use GPS"
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-red-500 focus:ring-red-500"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <button className="rounded-lg bg-gray-100 px-4 py-2 text-gray-600 hover:bg-gray-200">
                    📍
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Emergency Type</label>
                <select className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-red-500 focus:ring-red-500">
                  <option>Medical Emergency</option>
                  <option>Accident</option>
                  <option>Pregnancy</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="rounded-lg bg-red-50 p-4 text-sm text-red-800">
                ⚠️ For immediate life-threatening emergencies, please call 911 directly.
              </div>

              <button
                onClick={handleRequest}
                disabled={requestStatus === 'requesting'}
                className="w-full rounded-lg bg-red-600 px-4 py-3 font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-75"
              >
                {requestStatus === 'requesting' ? 'Requesting...' : 'REQUEST AMBULANCE NOW'}
              </button>
            </div>
          )}
        </div>

        {/* Map Placeholder */}
        <div className="relative h-[400px] overflow-hidden rounded-xl bg-gray-200 shadow-sm">
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="text-center">
              <span className="text-4xl">🗺️</span>
              <p className="mt-2 text-gray-500">Map View</p>
            </div>
          </div>
          {/* In a real app, integrate Google Maps or Leaflet here */}
        </div>
      </div>
    </div>
  );
}
