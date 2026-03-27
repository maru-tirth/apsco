import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import api from '../../api/axios';
import { formatDate, formatTime } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const StatCard = ({ label, value, sub, color = 'primary' }) => (
  <div className="card">
    <div className="text-sm text-gray-500 font-medium mb-1">{label}</div>
    <div className={`text-3xl font-black ${color === 'primary' ? 'text-primary' : 'text-gray-900'} mb-1`}>{value}</div>
    {sub && <div className="text-xs text-gray-400">{sub}</div>}
  </div>
);

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [todayRecord, setTodayRecord] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [attendanceRes, tasksRes] = await Promise.all([
          api.get('/attendance/today'),
          api.get('/tasks/me'),
        ]);
        setTodayRecord(attendanceRes.data.record);
        setTasks(tasksRes.data.tasks);
      } catch {
        // silently fail — data will be null/empty
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;

  const initials = user?.full_name
    ? user.full_name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <div className="max-w-5xl mx-auto">
      {/* Welcome header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900">
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.full_name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-500 mt-1">{formatDate(new Date())} · Here's your overview for today</p>
      </div>

      {/* Profile card */}
      <div className="card mb-6 flex items-center gap-5">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-xl font-black shrink-0">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-lg font-bold text-gray-900">{user?.full_name}</div>
          <div className="text-sm text-gray-500">{user?.email}</div>
          <div className="flex items-center gap-3 mt-1">
            {user?.department && (
              <span className="text-xs bg-primary-light text-primary font-medium px-2.5 py-0.5 rounded-full">
                {user.department}
              </span>
            )}
            <span className="text-xs bg-gray-100 text-gray-600 font-medium px-2.5 py-0.5 rounded-full capitalize">
              {user?.role}
            </span>
          </div>
        </div>
        <div className="text-right text-sm text-gray-500 hidden sm:block">
          {user?.phone && <div>{user.phone}</div>}
          <div className="text-xs text-gray-400 mt-1">Member since {formatDate(user?.created_at)}</div>
        </div>
      </div>

      {/* Today's attendance status */}
      <div className={`card mb-6 border-l-4 ${todayRecord?.check_in ? 'border-l-green-500' : 'border-l-yellow-400'}`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="text-sm text-gray-500 font-medium mb-1">Today's Attendance</div>
            {!todayRecord ? (
              <div className="font-semibold text-yellow-600">Not checked in yet</div>
            ) : todayRecord.check_out ? (
              <div className="font-semibold text-green-600">
                Checked in {formatTime(todayRecord.check_in)} · Out {formatTime(todayRecord.check_out)}
              </div>
            ) : (
              <div className="font-semibold text-green-600">
                Checked in at {formatTime(todayRecord.check_in)} · Still active
              </div>
            )}
          </div>
          <Link to="/employee/attendance" className="btn-primary text-sm">
            {!todayRecord ? 'Check In Now' : !todayRecord.check_out ? 'Check Out' : 'View Attendance'}
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Pending Tasks" value={pendingTasks} />
        <StatCard label="In Progress" value={inProgressTasks} color="gray" />
        <StatCard label="Completed" value={completedTasks} color="gray" />
        <StatCard label="Total Tasks" value={tasks.length} color="gray" />
      </div>

      {/* Recent tasks */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-gray-900">Recent Tasks</h2>
          <Link to="/employee/tasks" className="text-sm text-primary font-semibold hover:underline">
            View all →
          </Link>
        </div>

        {tasks.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-8">No tasks assigned yet.</p>
        ) : (
          <div className="space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div key={task.id} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 border border-gray-100">
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 text-sm truncate">{task.title}</div>
                  {task.location && <div className="text-xs text-gray-400 mt-0.5">{task.location}</div>}
                </div>
                <span className={`badge-${task.priority}`}>{task.priority}</span>
                <span className={`badge-${task.status.replace('_', '-')}`}>
                  {task.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
