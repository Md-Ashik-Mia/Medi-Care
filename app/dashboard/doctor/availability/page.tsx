'use client';

import { useState } from 'react';

export default function AvailabilityPage() {
  const [schedule, setSchedule] = useState({
    Monday: { enabled: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
    Tuesday: { enabled: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM'] },
    Wednesday: { enabled: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
    Thursday: { enabled: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM'] },
    Friday: { enabled: true, slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
    Saturday: { enabled: false, slots: [] },
    Sunday: { enabled: false, slots: [] },
  });

  const toggleDay = (day: string) => {
    setSchedule({
      ...schedule,
      [day]: { ...schedule[day as keyof typeof schedule], enabled: !schedule[day as keyof typeof schedule].enabled }
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Availability Settings</h2>
        <p className="mt-1 text-gray-600">Manage your weekly schedule and available time slots.</p>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="space-y-6">
          {Object.entries(schedule).map(([day, { enabled, slots }]) => (
            <div key={day} className="flex flex-col gap-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0 sm:flex-row sm:items-start">
              <div className="flex w-40 items-center gap-3">
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={() => toggleDay(day)}
                  className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className={`font-medium ${enabled ? 'text-gray-900' : 'text-gray-400'}`}>{day}</span>
              </div>

              <div className="flex-1">
                {enabled ? (
                  <div className="flex flex-wrap gap-2">
                    {slots.map((slot) => (
                      <div key={slot} className="group relative rounded-lg bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
                        {slot}
                        <button className="absolute -right-1 -top-1 hidden h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white group-hover:flex">
                          ✕
                        </button>
                      </div>
                    ))}
                    <button className="rounded-lg border border-dashed border-gray-300 px-3 py-1 text-sm font-medium text-gray-500 hover:border-indigo-500 hover:text-indigo-600">
                      + Add Slot
                    </button>
                  </div>
                ) : (
                  <p className="text-sm italic text-gray-400">Unavailable</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
          <button className="rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white transition-colors hover:bg-indigo-700">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
