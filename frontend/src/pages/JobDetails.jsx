import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import * as appService from '../services/applicationApi';
import { ArrowLeft, ExternalLink, Cpu, MessageSquare, Save } from 'lucide-react';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notes, setNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  const fetchApplicationDetails = async () => {
    try {
      setLoading(true);
      const res = await appService.getApplications();
      if (res.success) {
        const found = res.data.find((app) => app._id === id);
        if (found) {
          setApplication(found);
          setNotes(found.notes || '');
        } else {
          setError('Application vector record not registered.');
        }
      } else {
        setError('Failed to fetch user database.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection to server failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicationDetails();
  }, [id]);

  const handleSaveNotes = async () => {
    try {
      setSavingNotes(true);
      const res = await appService.updateApplication(id, { notes });
      if (res.success) {
        setApplication(res.data);
        alert('Notes updated in database.');
      } else {
        alert('Failed to save notes.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving notes.');
    } finally {
      setSavingNotes(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Wishlist': return 'tag-wishlist';
      case 'Applied': return 'tag-applied';
      case 'OA Scheduled': return 'tag-oa';
      case 'Interview': return 'tag-interview';
      case 'Selected': return 'tag-selected';
      case 'Rejected': return 'tag-rejected';
      default: return 'tag-applied';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not registered';
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="dashboard-layout select-none">
        <Sidebar />
        <main className="app-content">
          <div className="dashboard-loading flex flex-col items-center justify-center py-20 gap-3">
            <div className="spinner"></div>
            <p className="font-mono text-xs text-zinc-400">[ FETCHING VECTOR DETAILS... ]</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="dashboard-layout select-none">
        <Sidebar />
        <main className="app-content">
          <div className="alert alert-danger font-mono text-xs">{error || 'Vector not found.'}</div>
          <button className="btn btn-secondary text-xs" onClick={() => navigate('/applications')}>Back to Tracker</button>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-layout select-none">
      <Sidebar />
      <main className="app-content">
        <header className="view-header">
          <div className="flex items-center gap-3">
            <button className="btn-back" onClick={() => navigate('/applications')} aria-label="Go back">
              <ArrowLeft size={16} />
            </button>
            <div>
              <h2 className="view-title headline-contrast">{application.company} details</h2>
              <p className="font-mono text-[10.5px] text-zinc-400 mt-1">[ VECTOR ID: {application._id.toUpperCase()} ]</p>
            </div>
          </div>
        </header>

        <div className="job-details-container pt-4">
          <div className="job-details-grid">
            {/* Left Card: Telemetry Info */}
            <div className="workspace-panel p-6 flex flex-col gap-5">
              <h3 className="font-bold text-sm uppercase tracking-wider font-mono">[ PLACEMENT METADATA ]</h3>
              <div className="meta-info-list font-mono text-xs">
                <div className="meta-info-item">
                  <span className="text-zinc-400">COMPANY</span>
                  <span className="text-zinc-100 font-bold">{application.company}</span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">JOB ROLE</span>
                  <span className="text-zinc-100">{application.role}</span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">LOCATION TYPE</span>
                  <span className="text-zinc-100">{application.location || 'Remote'}</span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">SALARY PACKAGE</span>
                  <span className="text-zinc-100">{application.salary || 'Not registered'}</span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">STAGE STATUS</span>
                  <span className={`badge-capsule border ${getStatusClass(application.status)}`}>
                    {application.status}
                  </span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">APPLIED ON</span>
                  <span className="text-zinc-100">{formatDate(application.appliedDate)}</span>
                </div>
                <div className="meta-info-item">
                  <span className="text-zinc-400">DEADLINE EXPIRE</span>
                  <span className="text-zinc-100">{formatDate(application.deadline)}</span>
                </div>
                {application.jobLink && (
                  <div className="meta-info-item border-none">
                    <span className="text-zinc-400">ORIGINAL URL</span>
                    <a href={application.jobLink} target="_blank" rel="noopener noreferrer" className="text-orange-600 font-bold flex items-center gap-1 hover:underline">
                      Job Post URL <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right Card: Notes & AI shortcuts */}
            <div className="details-actions-panel">
              <div className="workspace-panel p-6 flex flex-col gap-4">
                <h3 className="font-bold text-sm uppercase tracking-wider font-mono">[ WORKSPACE NOTES ]</h3>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Insert recruiter names, callback details, or specific OA requirements..."
                  className="input-recessed notes-textarea h-40"
                ></textarea>
                <button 
                  className="btn btn-primary text-xs flex items-center gap-1 font-semibold self-end" 
                  onClick={handleSaveNotes} 
                  disabled={savingNotes}
                >
                  <Save size={12} /> {savingNotes ? 'Saving...' : 'Update Notes'}
                </button>
              </div>

              {/* AI Preparation shortcuts */}
              <div className="workspace-panel p-6 flex flex-col gap-4 mt-6">
                <h3 className="font-bold text-sm uppercase tracking-wider font-mono text-zinc-300">[ AI ASSISTANT SHORTCUTS ]</h3>
                <p className="text-[11px] text-zinc-400 leading-normal">Trigger Gemini evaluations specifically configured for the target role: "{application.role}".</p>
                <div className="flex flex-col gap-2.5">
                  <Link to="/ai-hub" className="btn btn-secondary flex items-center justify-center gap-1.5 text-xs py-3">
                    <Cpu size={14} className="text-orange-500" />
                    Scan Job Description
                  </Link>
                  <Link to={`/ai-hub?role=${encodeURIComponent(application.role)}`} className="btn btn-secondary flex items-center justify-center gap-1.5 text-xs py-3">
                    <MessageSquare size={14} className="text-orange-500" />
                    Generate Mock Questions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default JobDetails;
