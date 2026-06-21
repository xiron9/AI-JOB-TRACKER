import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import ActivityFeed from '../components/ActivityFeed';
import AddPlacementVectorModal from '../components/AddPlacementVectorModal';
import * as appService from '../services/applicationApi';
import { motion } from 'framer-motion';
import { Plus, Briefcase, FileText, ArrowRight, Play, CheckCircle, Clock, X, Sparkles } from 'lucide-react';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await appService.getApplications();
      if (res.success) {
        setApplications(res.data);
        setActivities(res.activities || []);
      } else {
        setError('Failed to fetch dashboard telemetry.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection to workspace server failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleAddJob = async (formData) => {
    try {
      const res = await appService.createApplication(formData);
      if (res.success) {
        fetchDashboardData();
      } else {
        alert('Failed to register application.');
      }
    } catch (err) {
      console.error(err);
      alert('Error creating application.');
    }
  };

  // Compute Stats
  const statTotal = applications.length;
  const statOA = applications.filter((a) => a.status === 'OA Scheduled' || a.status === 'OA Cleared').length;
  const statInterview = applications.filter((a) => a.status === 'Interview').length;
  const statOffers = applications.filter((a) => a.status === 'Selected').length;
  const statRejected = applications.filter((a) => a.status === 'Rejected').length;

  // Compute Deadlines
  const upcomingDeadlines = applications
    .filter((a) => a.deadline && a.status !== 'Selected' && a.status !== 'Rejected')
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 3);

  // Recent apps
  const recentApps = applications.slice(0, 3);

  return (
    <div className="dashboard-layout select-none bg-canvas">
      <Sidebar />
      <main className="app-content">
        <header className="view-header">
          <div>
            <h2 className="view-title headline-contrast">Placement dashboard</h2>
            <p className="font-mono text-[10.5px] text-zinc-500 mt-1">[ TARGET: MONITOR CORE PIPELINE METRICS ]</p>
          </div>
          <button 
            className="btn btn-primary btn-shine text-xs flex items-center gap-1.5 font-semibold uppercase tracking-wider" 
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={14} /> Add Placement Vector
          </button>
        </header>

        {loading ? (
          <div className="dashboard-loading flex flex-col items-center justify-center py-20 gap-3">
            <div className="spinner"></div>
            <p className="font-mono text-xs text-zinc-500">[ RUNNING: TELEMETRY FETCH... ]</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger font-mono text-xs text-red-400">{error}</div>
        ) : (
          <div className="dashboard-grid-container flex flex-col gap-8">
            {/* Top Statistics Strip */}
            <div className="stats-grid">
              <StatsCard
                title="Total applications"
                value={statTotal}
                icon={<Briefcase size={13} />}
                colorClass="border-l-2 border-zinc-700"
              />
              <StatsCard
                title="OA Scheduled"
                value={statOA}
                icon={<Clock size={13} />}
                colorClass="border-l-2 border-primary"
              />
              <StatsCard
                title="Active Interviews"
                value={statInterview}
                icon={<Play size={13} />}
                colorClass="border-l-2 border-red-500"
              />
              <StatsCard
                title="Offers Received"
                value={statOffers}
                icon={<CheckCircle size={13} />}
                colorClass="border-l-2 border-emerald-500"
              />
              <StatsCard
                title="Rejections"
                value={statRejected}
                icon={<X size={13} />}
                colorClass="border-l-2 border-zinc-600"
              />
            </div>

            {/* Quick Actions Panel */}
            <div className="workspace-panel p-6">
              <h3 className="font-sans font-bold text-sm text-zinc-300 mb-4 uppercase tracking-wider font-mono">[ WORKSPACE QUICK ACTIONS ]</h3>
              <div className="quick-actions-buttons">
                <Link to="/ai-hub" className="action-btn-link group">
                  <div className="action-icon">
                    <FileText size={16} />
                  </div>
                  <div className="action-info">
                    <h4 className="flex items-center gap-1">Analyze Job description <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></h4>
                    <p className="text-[10px] font-mono text-zinc-500">[ Gemini API scan ]</p>
                  </div>
                </Link>

                <Link to="/ai-hub?tab=prep" className="action-btn-link group">
                  <div className="action-icon">
                    <Sparkles size={16} />
                  </div>
                  <div className="action-info">
                    <h4 className="flex items-center gap-1">Generate Interview Qs <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></h4>
                    <p className="text-[10px] font-mono text-zinc-500">[ Gemini role simulation ]</p>
                  </div>
                </Link>

                <Link to="/applications" className="action-btn-link group">
                  <div className="action-icon">
                    <Briefcase size={16} />
                  </div>
                  <div className="action-info">
                    <h4 className="flex items-center gap-1">Open Tracker board <span className="transition-transform duration-300 group-hover:translate-x-1">→</span></h4>
                    <p className="text-[10px] font-mono text-zinc-500">[ Kanban grid status ]</p>
                  </div>
                </Link>
              </div>
            </div>

            {/* Content Split */}
            <div className="dashboard-content-split">
              <div className="flex flex-col gap-6">
                {/* Recent Jobs */}
                <div className="workspace-panel p-6">
                  <div className="card-header-row mb-4 flex justify-between items-center">
                    <h3 className="font-bold text-sm uppercase tracking-wider font-mono">[ RECENT APPLICATIONS ]</h3>
                    <Link to="/applications" className="text-link text-xs font-mono text-primary hover:underline">[ VIEW ALL → ]</Link>
                  </div>
                  {recentApps.length === 0 ? (
                    <div className="empty-state-text font-mono text-xs text-zinc-500">
                      <p>[ No applications logged. ]</p>
                    </div>
                  ) : (
                    <div className="table-responsive">
                      <table className="jobs-table">
                        <thead>
                          <tr>
                            <th>Company</th>
                            <th>Role</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {recentApps.map((app) => (
                            <tr key={app._id} onClick={() => navigate(`/applications/${app._id}`)} className="jobs-table-row">
                              <td><strong>{app.company}</strong></td>
                              <td>{app.role}</td>
                              <td>
                                <span className="badge-capsule tag-applied text-[9px]">
                                  {app.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Deadlines & Timeline */}
              <div className="flex flex-col gap-6">
                {/* Deadlines */}
                <div className="workspace-panel p-6">
                  <h3 className="font-bold text-sm uppercase tracking-wider font-mono mb-4">[ TELEMETRY DEADLINES ]</h3>
                  {upcomingDeadlines.length === 0 ? (
                    <p className="font-mono text-xs text-zinc-500">[ No upcoming deadlines ]</p>
                  ) : (
                    <div className="deadline-list">
                      {upcomingDeadlines.map((app) => {
                        const daysLeft = Math.ceil((new Date(app.deadline) - new Date()) / (1000 * 60 * 60 * 24));
                        const isOverdue = daysLeft < 0;
                        return (
                          <div key={app._id} className="deadline-item" onClick={() => navigate(`/applications/${app._id}`)}>
                            <div className="deadline-details">
                              <h4 className="font-bold text-xs">{app.company}</h4>
                              <p className="text-[10px] text-zinc-500">{app.role}</p>
                            </div>
                            <div className={`deadline-days font-mono text-[9px] ${isOverdue ? 'text-red-400' : daysLeft <= 2 ? 'text-primary' : 'text-zinc-500'}`}>
                              {isOverdue ? '[ OVERDUE ]' : daysLeft === 0 ? '[ TODAY ]' : daysLeft === 1 ? '[ 1D LEFT ]' : `[ ${daysLeft}D LEFT ]`}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Timeline activity feed */}
                <div className="workspace-panel p-6">
                  <h3 className="font-bold text-sm uppercase tracking-wider font-mono mb-4">[ TRANSACTION FEED ]</h3>
                  <ActivityFeed activities={activities} />
                </div>
              </div>
            </div>
          </div>
        )}

        <AddPlacementVectorModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddJob}
        />
      </main>
    </div>
  );
};

export default Dashboard;
