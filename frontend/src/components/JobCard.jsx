import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Calendar, Pencil, Trash2 } from 'lucide-react';

const JobCard = ({ application, onEdit, onDelete }) => {
  const navigate = useNavigate();

  const getStatusClass = (status) => {
    switch (status) {
      case 'Wishlist': return 'tag-wishlist';
      case 'Applied': return 'tag-applied';
      case 'OA Scheduled': return 'tag-oa';
      case 'OA Cleared': return 'tag-selected';
      case 'Interview': return 'tag-interview';
      case 'Selected': return 'tag-selected';
      case 'Rejected': return 'tag-rejected';
      default: return 'tag-applied';
    }
  };

  const getCompanyColorClass = (company) => {
    const c = company.toLowerCase();
    if (c.includes('google')) return 'bg-primary-light text-primary border-primary/30';
    if (c.includes('vercel')) return 'bg-obsidian text-zinc-100 border-zinc-800/80';
    if (c.includes('stripe')) return 'bg-zinc-900 text-primary border-zinc-800/80';
    if (c.includes('figma')) return 'bg-primary-light text-primary border-primary/30';
    if (c.includes('notion')) return 'bg-obsidian text-zinc-100 border-zinc-800/80';
    if (c.includes('airbnb')) return 'bg-primary-light text-primary border-primary/30';
    return 'bg-zinc-900 text-zinc-400 border-zinc-800/60';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <motion.div 
      className="job-card-flush select-none"
      onClick={() => navigate(`/applications/${application._id}`)}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.995 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
    >
      <div className="card-top">
        <span className={`company-badge border text-[11px] font-mono px-2 py-0.5 rounded-sm transition-all duration-150 hover:bg-primary hover:text-white ${getCompanyColorClass(application.company)}`}>
          {application.company}
        </span>
        <div className="card-actions-row" onClick={(e) => e.stopPropagation()}>
          <button 
            className="card-action-btn edit-btn text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800" 
            onClick={() => onEdit(application)}
            aria-label="Edit job"
          >
            <Pencil size={12} />
          </button>
          <button 
            className="card-action-btn delete-btn text-zinc-400 hover:text-red-400 hover:bg-red-950/20" 
            onClick={() => onDelete(application._id)}
            aria-label="Delete job"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-0.5">
        <h4 className="card-role text-[13.5px] font-bold text-zinc-100 leading-tight">{application.role}</h4>
        {application.salary && <p className="telemetry-mono text-[10.5px] text-zinc-400">{application.salary}</p>}
      </div>

      <div className="card-bottom">
        <span className={`badge-capsule border transition-all duration-200 cursor-pointer ${getStatusClass(application.status)}`}>
          {application.status}
        </span>
        {application.deadline ? (
          <div className="card-deadline telemetry-mono text-[10.5px] text-zinc-400">
            <Clock size={11} className="text-zinc-500 inline-block mr-1 align-text-bottom" />
            <span>{formatDate(application.deadline)}</span>
          </div>
        ) : (
          <div className="card-date telemetry-mono text-[10.5px] text-zinc-400">
            <Calendar size={11} className="text-zinc-500 inline-block mr-1 align-text-bottom" />
            <span>{formatDate(application.appliedDate)}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default JobCard;
