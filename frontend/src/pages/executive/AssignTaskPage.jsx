import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import Spinner from '../../components/common/Spinner';

const AssignTaskPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedEmployee = searchParams.get('employee');

  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    assigned_to: preselectedEmployee || '',
    location: '',
    deadline: '',
    priority: 'medium',
  });

  useEffect(() => {
    api.get('/users')
      .then((res) => {
        const emps = res.data.users.filter((u) => u.role === 'employee');
        setEmployees(emps);
      })
      .catch(() => {})
      .finally(() => setLoadingEmployees(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      await api.post('/tasks', form);
      setSuccess(true);
      setTimeout(() => navigate('/executive/dashboard'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingEmployees) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-900 mb-2">Assign Task</h1>
        <p className="text-gray-500">Create and assign a task to an employee</p>
      </div>

      <div className="card">
        {success ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Task Assigned!</h3>
            <p className="text-gray-500 text-sm">Redirecting to dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">Assign To *</label>
              <select
                name="assigned_to"
                value={form.assigned_to}
                onChange={handleChange}
                className="form-input"
                required
              >
                <option value="">Select employee...</option>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.full_name} {emp.department ? `(${emp.department})` : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Task Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g. Inspect piping system at Unit 3"
                required
              />
            </div>

            <div>
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="form-input resize-none"
                placeholder="Detailed description of the task..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Site Location</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. Unit 4, Refinery Block B"
                />
              </div>
              <div>
                <label className="form-label">Deadline</label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div>
              <label className="form-label">Priority</label>
              <div className="flex gap-3">
                {['low', 'medium', 'high'].map((p) => (
                  <label
                    key={p}
                    className={`flex-1 border-2 rounded-lg p-3 text-center cursor-pointer text-sm font-semibold capitalize transition-all ${
                      form.priority === p
                        ? p === 'high'
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : p === 'medium'
                          ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                          : 'border-gray-400 bg-gray-50 text-gray-700'
                        : 'border-gray-200 text-gray-400 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="priority"
                      value={p}
                      checked={form.priority === p}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    {p}
                  </label>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => navigate(-1)} className="btn-outline flex-1">
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? <><Spinner size="sm" /> Assigning...</> : 'Assign Task'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AssignTaskPage;
