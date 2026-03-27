import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatDate, formatTime, calcDuration } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const AttendancePage = () => {
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetchToday();
  }, []);

  const fetchToday = async () => {
    try {
      const res = await api.get('/attendance/today');
      setRecord(res.data.record);
    } catch {
      setError('Failed to load attendance data.');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async () => {
    setActionLoading(true);
    setError('');
    try {
      const res = await api.post('/attendance/checkin');
      setRecord(res.data.record);
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    setError('');
    try {
      const res = await api.put('/attendance/checkout');
      setRecord(res.data.record);
    } catch (err) {
      setError(err.response?.data?.message || 'Check-out failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const timeString = currentTime.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-black text-gray-900 mb-2">Attendance</h1>
      <p className="text-gray-500 mb-8">{formatDate(new Date())} · Mark your attendance for today</p>

      {/* Live clock card */}
      <div className="card text-center mb-6 bg-gradient-to-br from-gray-900 to-gray-800 border-0">
        <div className="text-5xl font-black text-white tracking-tight mb-1">{timeString}</div>
        <div className="text-gray-400 text-sm">{formatDate(new Date())}</div>
      </div>

      {/* Status card */}
      <div className="card mb-6">
        <h2 className="font-bold text-gray-900 mb-5">Today's Status</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        {!record ? (
          /* Not checked in */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-600 font-medium mb-1">You haven't checked in yet</p>
            <p className="text-gray-400 text-sm mb-6">Tap the button below to mark your arrival</p>
            <button
              onClick={handleCheckIn}
              disabled={actionLoading}
              className="btn-primary px-10 py-3 text-base disabled:opacity-60"
            >
              {actionLoading ? (
                <span className="flex items-center gap-2">
                  <Spinner size="sm" />
                  Checking in...
                </span>
              ) : (
                '✓ Check In'
              )}
            </button>
          </div>
        ) : !record.check_out ? (
          /* Checked in, not out */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-green-600 font-semibold text-lg mb-1">You're checked in</p>
            <p className="text-gray-500 text-sm mb-6">
              Checked in at <strong>{formatTime(record.check_in)}</strong> — session is active
            </p>
            <button
              onClick={handleCheckOut}
              disabled={actionLoading}
              className="bg-gray-800 hover:bg-gray-900 text-white font-semibold px-10 py-3 rounded-lg transition-colors text-base disabled:opacity-60"
            >
              {actionLoading ? (
                <span className="flex items-center gap-2">
                  <Spinner size="sm" />
                  Checking out...
                </span>
              ) : (
                '→ Check Out'
              )}
            </button>
          </div>
        ) : (
          /* Fully done for the day */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <p className="text-blue-600 font-semibold text-lg mb-4">Attendance complete for today!</p>

            {/* Summary */}
            <div className="grid grid-cols-3 gap-4 mt-4">
              {[
                { label: 'Check In', value: formatTime(record.check_in) },
                { label: 'Check Out', value: formatTime(record.check_out) },
                { label: 'Duration', value: calcDuration(record.check_in, record.check_out) },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-4">
                  <div className="text-xs text-gray-500 font-medium mb-1">{item.label}</div>
                  <div className="font-bold text-gray-900">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
