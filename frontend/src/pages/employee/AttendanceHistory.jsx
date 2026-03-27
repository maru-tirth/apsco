import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatDate, formatTime, calcDuration } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const AttendanceHistory = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterMonth, setFilterMonth] = useState('');

  useEffect(() => {
    api.get('/attendance/me')
      .then((res) => setRecords(res.data.records))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const months = [...new Set(records.map((r) => r.date?.slice(0, 7)))];

  const filtered = filterMonth
    ? records.filter((r) => r.date?.startsWith(filterMonth))
    : records;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-black text-gray-900 mb-2">Attendance History</h1>
      <p className="text-gray-500 mb-8">Your complete attendance records</p>

      {/* Filter */}
      <div className="card mb-6 flex items-center gap-4 flex-wrap">
        <label className="text-sm font-medium text-gray-700">Filter by month:</label>
        <select
          value={filterMonth}
          onChange={(e) => setFilterMonth(e.target.value)}
          className="form-input w-auto"
        >
          <option value="">All months</option>
          {months.map((m) => (
            <option key={m} value={m}>
              {new Date(m + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </option>
          ))}
        </select>
        <div className="text-sm text-gray-500 ml-auto">
          {filtered.length} record{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-gray-400 text-sm">No attendance records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Date', 'Check In', 'Check Out', 'Duration', 'Status'].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-medium text-gray-900">{formatDate(record.date)}</td>
                    <td className="px-5 py-4 text-gray-600">{formatTime(record.check_in)}</td>
                    <td className="px-5 py-4 text-gray-600">{formatTime(record.check_out)}</td>
                    <td className="px-5 py-4 text-gray-600">{calcDuration(record.check_in, record.check_out)}</td>
                    <td className="px-5 py-4">
                      {record.check_in && record.check_out ? (
                        <span className="badge-completed">Present</span>
                      ) : record.check_in ? (
                        <span className="badge-in-progress">Checked In</span>
                      ) : (
                        <span className="badge-pending">Absent</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceHistory;
