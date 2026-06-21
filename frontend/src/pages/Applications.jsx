import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import AddPlacementVectorModal from '../components/AddPlacementVectorModal';
import * as appService from '../services/applicationApi';
import { motion, AnimatePresence } from 'framer-motion';
import { KanbanSquare, List, Plus } from 'lucide-react';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  
  // View mode: 'kanban' or 'list'
  const [viewMode, setViewMode] = useState('kanban');

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await appService.getApplications();
      if (res.success) {
        setApplications(res.data);
      } else {
        setError('Failed to fetch user applications pipeline.');
      }
    } catch (err) {
      console.error(err);
      setError('Connection to server failed.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleCreateOrUpdateJob = async (formData) => {
    try {
      if (editingJob) {
        const res = await appService.updateApplication(editingJob._id, formData);
        if (res.success) {
          fetchApplications();
        } else {
          alert('Failed to update vector.');
        }
      } else {
        const res = await appService.createApplication(formData);
        if (res.success) {
          fetchApplications();
        } else {
          alert('Failed to register vector.');
        }
      }
    } catch (err) {
      console.error(err);
      alert('Error updating application.');
    } finally {
      setEditingJob(null);
    }
  };

  const handleDeleteJob = async (id) => {
    if (window.confirm('Are you sure you want to remove this placement record?')) {
      try {
        const res = await appService.deleteApplication(id);
        if (res.success) {
          setApplications((prev) => prev.filter((a) => a._id !== id));
        } else {
          alert('Failed to delete vector.');
        }
      } catch (err) {
        console.error(err);
        alert('Error removing application.');
      }
    }
  };

  const handleEditClick = (application) => {
    setEditingJob(application);
    setIsModalOpen(true);
  };

  // Drag and Drop mechanics
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('applicationId', id);
  };

  const handleDrop = async (e, targetStage) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('applicationId');
    if (!id) return;

    // Optimistic UI state update
    const originalApps = [...applications];
    setApplications((prev) => 
      prev.map((app) => (app._id === id ? { ...app, status: targetStage } : app))
    );

    try {
      const res = await appService.updateApplication(id, { status: targetStage });
      if (!res.success) {
        setApplications(originalApps);
        alert('Server validation failed.');
      }
    } catch (err) {
      console.error(err);
      setApplications(originalApps);
      alert('Network error updating stage.');
    }
  };

  const getFilteredAndSortedApps = () => {
    let result = [...applications];

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (app) =>
          app.company.toLowerCase().includes(query) ||
          app.role.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'All') {
      result = result.filter((app) => app.status === statusFilter);
    }

    if (sortOrder === 'newest') {
      result.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    } else if (sortOrder === 'oldest') {
      result.sort((a, b) => new Date(a.appliedDate) - new Date(b.appliedDate));
    } else if (sortOrder === 'deadline') {
      result.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
    }

    return result;
  };

  const filteredApps = getFilteredAndSortedApps();

  const kanbanStages = [
    { title: 'Wishlist', stage: 'Wishlist', borderClass: 'border-t-2 border-zinc-700' },
    { title: 'Applied', stage: 'Applied', borderClass: 'border-t-2 border-zinc-500' },
    { title: 'OA Scheduled', stage: 'OA Scheduled', borderClass: 'border-t-2 border-orange-500' },
    { title: 'Interview', stage: 'Interview', borderClass: 'border-t-2 border-orange-600' },
    { title: 'Offers / Selected', stage: 'Selected', borderClass: 'border-t-2 border-orange-400' },
    { title: 'Rejected', stage: 'Rejected', borderClass: 'border-t-2 border-zinc-800' }
  ];

  return (
    <div className="dashboard-layout select-none">
      <Sidebar />
      <main className="app-content">
        <header className="view-header">
          <div>
            <h2 className="view-title headline-contrast">Applications Repository</h2>
            <p className="font-mono text-[10.5px] text-zinc-400 mt-1">[ TARGET: MONITOR ACTIVE CHANNELS ]</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-obsidian border border-zinc-800/60 rounded-md p-1">
              <button 
                className={`p-1.5 rounded-sm transition-colors duration-200 ${viewMode === 'kanban' ? 'bg-primary text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                onClick={() => setViewMode('kanban')}
                title="Board View"
              >
                <KanbanSquare size={14} />
              </button>
              <button 
                className={`p-1.5 rounded-sm transition-colors duration-200 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <List size={14} />
              </button>
            </div>
            <button 
              className="btn btn-primary text-xs flex items-center gap-1.5 font-semibold uppercase tracking-wider" 
              onClick={() => { setEditingJob(null); setIsModalOpen(true); }}
            >
              <Plus size={14} /> New Vector
            </button>
          </div>
        </header>

        {/* Filter controls strip */}
        <div className="filter-controls-row border-b border-zinc-800/60 pb-4">
          <SearchBar query={searchQuery} onQueryChange={setSearchQuery} />
          <FilterPanel
            selectedStatus={statusFilter}
            onStatusChange={setStatusFilter}
            selectedSort={sortOrder}
            onSortChange={setSortOrder}
          />
        </div>

        {loading ? (
          <div className="dashboard-loading flex flex-col items-center justify-center py-20 gap-3">
            <div className="spinner"></div>
            <p className="font-mono text-xs text-zinc-400">[ RUNNING: REGISTRY SYNC... ]</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger font-mono text-xs">{error}</div>
        ) : (
          <div className="applications-view-container pt-4">
            {viewMode === 'kanban' ? (
              /* KANBAN GRID */
              <div className="kanban-board">
                {kanbanStages.map((stage) => {
                  const stageApps = filteredApps.filter((app) => app.status === stage.stage);
                  return (
                    <div 
                      key={stage.stage} 
                      className={`board-column ${stage.borderClass}`}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => handleDrop(e, stage.stage)}
                    >
                      <div className="board-column-header">
                        <span className="board-column-title uppercase tracking-wider">{stage.title}</span>
                        <span className="board-column-count">{stageApps.length}</span>
                      </div>
                      
                      <div className="cards-container">
                        <AnimatePresence mode="popLayout">
                          {stageApps.length === 0 ? (
                            <div className="column-drag-placeholder font-mono text-[10px]">
                              [ empty stage ]
                            </div>
                          ) : (
                            stageApps.map((app) => (
                              <motion.div 
                                key={app._id} 
                                layout
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                                draggable 
                                onDragStart={(e) => handleDragStart(e, app._id)}
                                className="w-full"
                              >
                                <JobCard
                                  application={app}
                                  onEdit={handleEditClick}
                                  onDelete={handleDeleteJob}
                                />
                              </motion.div>
                            ))
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* LIST MATRIX VIEW */
              <div className="workspace-panel p-6">
                {filteredApps.length === 0 ? (
                  <div className="empty-state-text font-mono text-xs text-zinc-400">
                    <p>[ No applications match target filter queries ]</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="jobs-table">
                      <thead>
                        <tr>
                          <th>Company</th>
                          <th>Role</th>
                          <th>Location</th>
                          <th>Salary</th>
                          <th>Status</th>
                          <th>Deadline</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApps.map((app) => (
                          <tr key={app._id} className="jobs-table-row">
                            <td><strong>{app.company}</strong></td>
                            <td>{app.role}</td>
                            <td>{app.location}</td>
                            <td className="font-mono text-[11px]">{app.salary || '-'}</td>
                            <td>
                              <span className="badge-capsule tag-applied text-[9px]">
                                {app.status}
                              </span>
                            </td>
                            <td className="font-mono text-[11px]">{app.deadline ? new Date(app.deadline).toLocaleDateString() : '-'}</td>
                            <td>
                              <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                                <button className="text-xs text-zinc-400 hover:text-primary font-bold" onClick={() => handleEditClick(app)}>Edit</button>
                                <button className="text-xs text-red-500 hover:text-red-700 font-bold" onClick={() => handleDeleteJob(app._id)}>Delete</button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <AddPlacementVectorModal
          isOpen={isModalOpen}
          onClose={() => { setIsModalOpen(false); setEditingJob(null); }}
          onSubmit={handleCreateOrUpdateJob}
          initialData={editingJob}
        />
      </main>
    </div>
  );
};

export default Applications;
