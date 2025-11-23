'use client';

import { useEffect, useState } from 'react';
import BookingModal from '../../../../components/BookingModal';
import { fetcher } from '../../../../lib/auth';

interface Doctor {
  _id: string;
  fullName: string;
  specialization: string;
  experience: number;
  availableSlots: string[];
}

export default function DoctorListPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const data = await fetcher('/doctor/list');
        setDoctors(data);
      } catch (err: any) {
        console.error('Failed to load doctors:', err);
        setError('Failed to load doctors');
        // Fallback to mock data if API fails (for demo purposes if backend isn't running)
        const mockDoctors = [
            { _id: '1', fullName: 'Dr. Sarah Wilson', specialization: 'Cardiologist', experience: 10, availableSlots: ['10:00 AM', '2:00 PM'] },
            { _id: '2', fullName: 'Dr. James Chen', specialization: 'General Physician', experience: 8, availableSlots: ['11:00 AM', '3:00 PM'] },
            { _id: '3', fullName: 'Dr. Emily Parker', specialization: 'Dermatologist', experience: 5, availableSlots: ['9:00 AM', '4:00 PM'] },
        ];
        setDoctors(mockDoctors);
      } finally {
        setLoading(false);
      }
    };

    loadDoctors();
  }, []);

  const filteredDoctors = doctors.filter(doc =>
    doc.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Find a Doctor</h2>
          <p className="mt-1 text-gray-600">Book appointments with top specialists.</p>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search doctors or specialties..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:w-64"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <div key={doctor._id} className="group overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md">
              <div className="h-24 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              <div className="relative px-6 pb-6">
                <div className="absolute -top-12 left-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-indigo-50 text-3xl shadow-sm">
                  👨‍⚕️
                </div>
                <div className="mt-10">
                  <h3 className="text-lg font-bold text-gray-800">{doctor.fullName}</h3>
                  <p className="text-sm font-medium text-indigo-600">{doctor.specialization}</p>
                  <p className="mt-2 text-sm text-gray-500">{doctor.experience} years experience</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {doctor.availableSlots && doctor.availableSlots.slice(0, 3).map(slot => (
                      <span key={slot} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        {slot}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setSelectedDoctor(doctor);
                      setIsModalOpen(true);
                    }}
                    className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedDoctor && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          doctorName={selectedDoctor.fullName}
          doctorId={selectedDoctor._id}
          availableSlots={selectedDoctor.availableSlots || []}
        />
      )}
    </div>
  );
}
