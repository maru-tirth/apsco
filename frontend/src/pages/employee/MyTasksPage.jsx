import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatDate } from '../../utils/formatDate';
import Spinner from '../../components/common/Spinner';

const statusOptions = ['pending', 'in_progress', 'completed'];
const filterTabs = ['all', 'pending', 'in_progress', 'completed'];

const priorityBadge = (p) => {
  const map = { high: 'badge-high', medium: 'badge-medium', low: 'badge-low' };
  return map[p] || 'badge-low';
};

const statusBadge = (s) => {
  const map = { pending: 'badge-pending', in_progress: 'badge-in-progress', completed: 'badge-completed' };
  return map[s] || 'badge-pending';
};

const MyTasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [updating, setUpdating] = useState(null); // task id being updated

  useEffect(() => {
    api.get('/tasks/me')
      .then((res) => setTasks(res.data.tasks))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    setUpdating(taskId);
    try {
      const res = await api.patch(`/tasks/${taskId}/status`, { status: newStatus });
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: res.data.task.status } : t))
      );
    } catch {
      alert('Failed to update status. Please try again.');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = activeTab === 'all' ? tasks : tasks.filter((t) => t.status === activeTab);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-black text-gray-900 mb-2">My Tasks</h1>
      <p className="text-gray-500 mb-6">Tasks assigned to you — update status as you progress</p>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${
              activeTab === tab
                ? 'bg-white text-primary shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab.replace('_', ' ')}
            <span className="ml-1.5 text-xs">
              ({tab === 'all' ? tasks.length : tasks.filter((t) => t.status === tab).length})
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-16 text-gray-400">
          <svg className="w-12 h-12 mx-auto mb-3 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          No tasks in this category.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((task) => (
            <div key={task.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  {/* Title + badges */}
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <h3 className="font-bold text-gray-900">{task.title}</h3>
                    <span className={priorityBadge(task.priority)}>{task.priority}</span>
                    <span className={statusBadge(task.status)}>{task.status.replace('_', ' ')}</span>
                  </div>

                  {task.description && (
                    <p className="text-gray-500 text-sm mb-3 leading-relaxed">{task.description}</p>
                  )}

                  {/* Meta info */}
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-400">
                    {task.location && (
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        {task.location}
                      </span>
                    )}
                    {task.deadline && (
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Due: {formatDate(task.deadline)}
                      </span>
                    )}
                    {task.assigned_by_name && (
                      <span>Assigned by: {task.assigned_by_name}</span>
                    )}
                  </div>
                </div>

                {/* Status selector */}
                <div className="shrink-0">
                  {updating === task.id ? (
                    <Spinner size="sm" />
                  ) : (
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary bg-white cursor-pointer"
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {s.replace('_', ' ').replace(/^\w/, (c) => c.toUpperCase())}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTasksPage;
