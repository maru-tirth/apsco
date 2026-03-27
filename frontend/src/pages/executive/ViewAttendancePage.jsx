import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatDate, formatTime, calcDuration } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const ViewAttendancePage = () => {
  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filterDate, setFilterDate] = useState('');
  const [filterEmployee, setFilterEmployee] = useState('');

  useEffect(() => {
    Promise.all([
      api.get('/attendance'),
      api.get('/users'),
    ]).then(([attRes, usersRes]) => {
      setRecords(attRes.data.records);
      setEmployees(usersRes.data.users.filter((u) => u.role === 'employee'));
    }).catch(() => {})
    .finally(() => setLoading(false));
  }, []);

  const applyFilters = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterDate) params.set('date', filterDate);
      if (filterEmployee) params.set('userId', filterEmployee);
      const res = await api.get(`/attendance?${params.toString()}`);
      setRecords(res.data.records);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = async () => {
    setFilterDate('');
    setFilterEmployee('');
    setLoading(true);
    try {
      const res = await api.get('/attendance');
      setRecords(res.data.records);
    } catch {
    } finally {
      setLoading(false);
    }
  };

  // Client-side CSV export
  const exportCSV = () => {
    const headers = ['Employee', 'Department', 'Date', 'Check In', 'Check Out', 'Duration'];
    const rows = records.map((r) => [
      r.full_name,
      r.department || '',
      formatDate(r.date),
      formatTime(r.check_in),
      formatTime(r.check_out),
      calcDuration(r.check_in, r.check_out),
    ]);
    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const checkedInToday = records.filter((r) => r.check_in).length;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-black text-gray-900">Attendance Records</h1>
        <button onClick={exportCSV} className="btn-outline text-sm">
          Export CSV
        </button>
      </div>
      <p className="text-gray-500 mb-6">View and filter employee attendance</p>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Records', value: records.length },
          { label: 'Present', value: checkedInToday },
          { label: 'Absent / Unknown', value: records.length - checkedInToday },
        ].map((s) => (
          <div key={s.label} className="card text-center">
            <div className="text-3xl font-black text-primary mb-1">{s.value}</div>
            <div className="text-sm text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="form-label">Filter by Date</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="form-input w-auto"
            />
          </div>
          <div>
            <label className="form-label">Filter by Employee</label>
            <select
              value={filterEmployee}
              onChange={(e) => setFilterEmployee(e.target.value)}
              className="form-input w-auto"
            >
              <option value="">All employees</option>
              {employees.map((e) => (
                <option key={e.id} value={e.id}>{e.full_name}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button onClick={applyFilters} className="btn-primary text-sm">
              Apply Filters
            </button>
            <button onClick={clearFilters} className="btn-outline text-sm">
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-40">
            <Spinner size="lg" />
          </div>
        ) : records.length === 0 ? (
          <div className="p-10 text-center text-gray-400 text-sm">No attendance records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {['Employee', 'Department', 'Date', 'Check In', 'Check Out', 'Duration', 'Status'].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {records.map((rec) => (
                  <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {rec.full_name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-900 whitespace-nowrap">{rec.full_name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-gray-500">{rec.department || '—'}</td>
                    <td className="px-5 py-4 text-gray-900 whitespace-nowrap">{formatDate(rec.date)}</td>
                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{formatTime(rec.check_in)}</td>
                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{formatTime(rec.check_out)}</td>
                    <td className="px-5 py-4 text-gray-600">{calcDuration(rec.check_in, rec.check_out)}</td>
                    <td className="px-5 py-4">
                      {rec.check_in && rec.check_out ? (
                        <span className="badge-completed">Present</span>
                      ) : rec.check_in ? (
                        <span className="badge-in-progress">Active</span>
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

export default ViewAttendancePage;
