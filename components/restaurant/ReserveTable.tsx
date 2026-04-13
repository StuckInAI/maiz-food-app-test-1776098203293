'use client';

import { useState } from 'react';
import { Users, Clock, Calendar } from 'lucide-react';
import { Restaurant } from '@/data/restaurants';

const timeSlots = [
  '6:00 PM', '6:45 PM', '7:00 PM', '7:45 PM', '8:00 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '10:00 PM', '10:30 PM',
];

export default function ReserveTable({ restaurant }: { restaurant: Restaurant }) {
  const [guests, setGuests] = useState('');
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleProceed = () => {
    if (!guests || !date || !selectedSlot) {
      alert('Please fill in all fields and select a time slot.');
      return;
    }
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-3">✅</div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Reservation Confirmed!</h3>
        <p className="text-green-700 text-sm">
          Your table at <strong>{restaurant.name}</strong> has been reserved for {guests} guests on {date} at {selectedSlot}.
        </p>
        <button
          onClick={() => setConfirmed(false)}
          className="mt-4 bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
        >
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-xl p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Reservation Details</h3>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-32">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={guests}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setGuests(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary appearance-none"
          >
            <option value="">Guests</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
        <div className="relative flex-1 min-w-32">
          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={time}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTime(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary appearance-none"
          >
            <option value="">Time (All Day)</option>
            <option value="lunch">Lunch</option>
            <option value="dinner">Dinner</option>
          </select>
        </div>
        <div className="relative flex-1 min-w-32">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="date"
            value={date}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDate(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <h4 className="font-medium text-gray-700 mb-3">Select Slot</h4>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
        {timeSlots.map((slot, i) => (
          <button
            key={`${slot}-${i}`}
            onClick={() => setSelectedSlot(slot)}
            className={`py-2 px-3 rounded-full text-xs font-medium border transition-colors ${
              selectedSlot === slot
                ? 'bg-primary text-white border-primary'
                : 'border-gray-300 text-gray-600 hover:border-primary hover:text-primary'
            }`}
          >
            {slot}
          </button>
        ))}
      </div>

      <button
        onClick={handleProceed}
        className="bg-primary text-white px-8 py-2.5 rounded-full text-sm font-medium hover:bg-primary-dark transition-colors"
      >
        Proceed
      </button>
    </div>
  );
}
