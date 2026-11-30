import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import toast from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { useDarkMode } from '../context/DarkModeContext';
import Sidebar from '../components/Sidebar';
import EmptyState from '../components/EmptyState';
import { useNavigate } from 'react-router-dom';

const MyApplications = () => {
  const { logout } = useContext(AuthContext);
  const { dark } = useDarkMode();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [withdrawingId, setWithdrawingId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/my-applications');
      setApplications(response.data.applications);
    } catch (error) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Withdraw this application? This cannot be undone.')) return;
    setWithdrawingId(applicationId);
    try {
      await api.delete(`/applications/${applicationId}/withdraw`);
      toast.success('Application withdrawn');
      setApplications(prev =>
        prev.map(a => a.id === applicationId ? { ...a, status: 'withdrawn' } : a)
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to withdraw application');
    } finally {
      setWithdrawingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'accepted': return 'bg-green-100 text-green-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      case 'withdrawn': return 'bg-gray-100 text-gray-500';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className={`flex min-h-screen ${dark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Sidebar role="freelancer" onLogout={logout} />
      
      <div className="flex-1 lg:ml-[280px] p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-5xl mx-auto">
          <h1 className={`flex items-center justify-center text-3xl font-bold mb-8 ${dark ? 'text-white' : 'text-gray-800'}`}>My Applications</h1>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`${dark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 animate-pulse`}>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map(app => (
                <motion.div key={app.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className={`${dark ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold ${dark ? 'text-white' : 'text-gray-800'}`}>{app.job?.title}</h3>
                      <p className={`mt-2 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{app.proposalMessage}</p>
                      <div className={`mt-4 flex items-center gap-4 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>Budget: {app.proposedBudget}</span>
                        <span>•</span>
                        <span>Contact: {app.contactMethod}</span>
                        <span>•</span>
                        <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                  </div>
                  {app.status === 'pending' && (
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => handleWithdraw(app.id)}
                        disabled={withdrawingId === app.id}
                        className="px-4 py-2 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
                      >
                        {withdrawingId === app.id ? 'Withdrawing...' : 'Withdraw Application'}
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {applications.length === 0 && !loading && (
            <EmptyState
              type="applications"
              title="No applications yet"
              description="Browse open jobs and submit your first proposal to get started."
              actionLabel="Explore Jobs"
              onAction={() => navigate('/freelancer/jobs')}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MyApplications;
