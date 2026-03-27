import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const StatCard = ({ label, value, color = 'primary', icon }) => (
  <div className="card flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color === 'primary' ? 'bg-primary-light text-primary' : 'bg-gray-100 text-gray-600'}`}>
      {icon}
    </div>
    <div>
      <div className={`text-3xl font-black ${color === 'primary' ? 'text-primary' : 'text-gray-900'}`}>{value}</div>
      <div className="text-sm text-gray-500 font-medium">{label}</div>
    </div>
  </div>
);

const ExecutiveDashboard = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    Promise.all([
      api.get('/users'),
      api.get('/tasks'),
      api.get(`/attendance?date=${today}`),
    ])
      .then(([usersRes, tasksRes, attRes]) => {
        setEmployees(usersRes.data.users.filter((u) => u.role === 'employee'));
        setTasks(tasksRes.data.tasks);
        setAttendance(attRes.data.records);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const pendingTasks = tasks.filter((t) => t.status === 'pending').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress').length;
  const checkedInToday = attendance.filter((a) => a.check_in).length;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900">
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.full_name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1">{formatDate(new Date())} · Executive Overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Employees"
          value={employees.length}
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatCard
          label="Present Today"
          value={checkedInToday}
          color="gray"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasks}
          color="gray"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatCard
          label="In Progress"
          value={inProgressTasks}
          color="gray"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Recent Tasks</h2>
            <Link to="/executive/tasks/assign" className="btn-primary text-sm py-1.5">
              + Assign Task
            </Link>
          </div>
          {tasks.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-6">No tasks yet.</p>
          ) : (
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 text-sm truncate">{task.title}</div>
                    <div className="text-xs text-gray-400">{task.assigned_to_name || 'Unassigned'}</div>
                  </div>
                  <span className={`badge-${task.status.replace('_', '-')}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                  <Link
                    to={`/executive/tasks/${task.id}/edit`}
                    className="text-xs text-primary hover:underline"
                  >
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Today's attendance */}
        <div className="card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900">Today's Attendance</h2>
            <Link to="/executive/attendance" className="text-sm text-primary font-semibold hover:underline">
              View all →
            </Link>
          </div>
          {attendance.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-6">No attendance records for today.</p>
          ) : (
            <div className="space-y-2">
              {attendance.slice(0, 6).map((rec) => (
                <div key={rec.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {rec.full_name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 text-sm truncate">{rec.full_name}</div>
                    <div className="text-xs text-gray-400">{rec.department || 'No department'}</div>
                  </div>
                  {rec.check_in && rec.check_out ? (
                    <span className="badge-completed">Done</span>
                  ) : rec.check_in ? (
                    <span className="badge-in-progress">Active</span>
                  ) : (
                    <span className="badge-pending">Absent</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExecutiveDashboard;
