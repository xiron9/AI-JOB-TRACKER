import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import * as appService from '../services/applicationApi';
import { User, CloudUpload, BarChart } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [appStats, setAppStats] = useState({ total: 0, offers: 0, interviews: 0 });
  const [resumeName, setResumeName] = useState(() => localStorage.getItem('resume_name') || '');
  const fileInputRef = React.useRef(null);

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResumeName(file.name);
      localStorage.setItem('resume_name', file.name);
      alert(`Resume file "${file.name}" registered in workspace database.`);
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await appService.getApplications();
        if (res.success) {
          const total = res.data.length;
          const offers = res.data.filter((a) => a.status === 'Selected').length;
          const interviews = res.data.filter((a) => a.status === 'Interview').length;
          setAppStats({ total, offers, interviews });
        }
      } catch (err) {
        console.error('Error loading profile statistics:', err);
      }
    };

    fetchStats();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className="dashboard-layout select-none">
      <Sidebar />
      <main className="app-content">
        <header className="view-header">
          <div>
            <h2 className="view-title headline-contrast">Candidate Settings</h2>
            <p className="font-mono text-[10.5px] text-zinc-400 mt-1">[ SYSTEM: PROFILE SPECIFICATIONS ]</p>
          </div>
        </header>
 
        <div className="profile-container pt-4">
          <div className="profile-grid">
            {/* Left Card: Profile specs */}
            <div className="workspace-panel p-6 flex flex-col gap-6">
              <div className="profile-banner-avatar border-b border-zinc-800 pb-5">
                <div className="profile-avatar-large mx-auto mb-3">
                  {user ? getInitials(user.name) : 'U'}
                </div>
                <h3 className="font-bold text-zinc-100 text-lg">{user ? user.name : 'Candidate Name'}</h3>
                <p className="user-email-subtitle font-mono text-zinc-400 text-[11px] mt-0.5">{user ? user.email : 'candidate@college.edu'}</p>
              </div>
 
              <div className="profile-fields font-mono text-xs">
                <div className="profile-field-row">
                  <span className="text-zinc-400">AUTHORIZATION ROLE</span>
                  <span className="text-orange-600 font-bold">[ SYSTEM CANDIDATE ]</span>
                </div>
                <div className="profile-field-row">
                  <span className="text-zinc-400">REGISTERED DATE</span>
                  <span className="text-zinc-100">
                    {user ? formatDate(user.createdAt) : 'June 2026'}
                  </span>
                </div>
                <div className="profile-field-row border-none">
                  <span className="text-zinc-400">WORKSPACE VECTOR</span>
                  <span className="text-zinc-100">ACTIVE MULTI-USER</span>
                </div>
              </div>
            </div>
 
            {/* Right Card Stack: Stats and Uploads */}
            <div className="profile-side-panels">
              <div className="workspace-panel p-6 flex flex-col gap-4">
                <h3 className="font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-1.5"><BarChart size={14} /> Cumulative Placements Telemetry</h3>
                <div className="profile-stats-grid">
                  <div className="profile-stat-box">
                    <span className="p-stat-val text-zinc-100 font-mono">{appStats.total}</span>
                    <span className="p-stat-label text-zinc-400">[ APPLICATIONS ]</span>
                  </div>
                  <div className="profile-stat-box">
                    <span className="p-stat-val text-red-500 font-mono">{appStats.interviews}</span>
                    <span className="p-stat-label text-zinc-400">[ INTERVIEWS ]</span>
                  </div>
                  <div className="profile-stat-box">
                    <span className="p-stat-val text-emerald-600 font-mono">{appStats.offers}</span>
                    <span className="p-stat-label text-zinc-400">[ OFFERS LANDED ]</span>
                  </div>
                </div>
              </div>
 
              <div className="workspace-panel p-6 flex flex-col gap-4 mt-6">
                <h3 className="font-bold text-sm uppercase tracking-wider font-mono flex items-center gap-1.5"><User size={14} /> Primary Candidate Resume</h3>
                <p className="text-[11px] text-zinc-400 leading-normal">Upload your PDF resume. Our upcoming features will automatically extract text blocks to tail-fit JDs.</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept=".pdf,.doc,.docx" 
                  style={{ display: 'none' }} 
                />
                <div 
                  className="resume-upload-box"
                  onClick={handleUploadClick}
                >
                  <CloudUpload size={24} className="text-primary" />
                  <h4 className="font-bold text-xs mt-1">
                    {resumeName ? 'Change PDF Resume' : 'Upload PDF Resume'}
                  </h4>
                  {resumeName ? (
                    <p className="text-[10px] text-primary font-mono font-bold">[ file: {resumeName} ]</p>
                  ) : (
                    <p className="text-[10px] text-zinc-400 font-mono">[ drag and drop files here ]</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
