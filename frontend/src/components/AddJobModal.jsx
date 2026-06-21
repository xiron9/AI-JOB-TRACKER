import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Save } from 'lucide-react';

const AddJobModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    location: 'Remote',
    jobLink: '',
    salary: '',
    status: 'Wishlist',
    deadline: '',
    appliedDate: new Date().toISOString().split('T')[0],
    notes: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || '',
        role: initialData.role || '',
        location: initialData.location || 'Remote',
        jobLink: initialData.jobLink || '',
        salary: initialData.salary || '',
        status: initialData.status || 'Wishlist',
        deadline: initialData.deadline ? new Date(initialData.deadline).toISOString().split('T')[0] : '',
        appliedDate: initialData.appliedDate ? new Date(applicationDateFix(initialData.appliedDate)).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        company: '',
        role: '',
        location: 'Remote',
        jobLink: '',
        salary: '',
        status: 'Wishlist',
        deadline: '',
        appliedDate: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
  }, [initialData, isOpen]);

  const applicationDateFix = (dateStr) => {
    return dateStr ? new Date(dateStr) : new Date();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) {
      alert('Company name and Role are required.');
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal active select-none">
          {/* Overlay background */}
          <motion.div 
            className="modal-overlay modal-overlay-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Card Container */}
          <motion.div 
            className="modal-card"
            initial={{ scale: 0.96, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <button className="modal-close text-zinc-400 hover:text-zinc-900" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>
            <div className="modal-header">
              <h3 className="text-zinc-900 font-bold">{initialData ? 'Edit Placement Vector' : 'Register Placement Vector'}</h3>
              <p className="text-xs text-zinc-400 font-mono">[ Stage: Workspace Database Link ]</p>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="company" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Google, Stripe, Vercel"
                    className="input-recessed"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="role" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Job Role</label>
                  <input
                    type="text"
                    id="role"
                    name="role"
                    required
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="Software Engineer Intern"
                    className="input-recessed"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Location</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Remote, San Francisco, CA"
                    className="input-recessed"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="salary" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Salary / package</label>
                  <input
                    type="text"
                    id="salary"
                    name="salary"
                    value={formData.salary}
                    onChange={handleChange}
                    placeholder="$120,000 / yr"
                    className="input-recessed"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="jobLink" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Job listing Link</label>
                  <input
                    type="url"
                    id="jobLink"
                    name="jobLink"
                    value={formData.jobLink}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="input-recessed"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="status" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Recruitment Stage</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="input-recessed cursor-pointer"
                  >
                    <option value="Wishlist">Wishlist</option>
                    <option value="Applied">Applied</option>
                    <option value="OA Scheduled">OA Scheduled</option>
                    <option value="OA Cleared">OA Cleared</option>
                    <option value="Interview">Interview</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="appliedDate" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Applied Date</label>
                  <input
                    type="date"
                    id="appliedDate"
                    name="appliedDate"
                    value={formData.appliedDate}
                    onChange={handleChange}
                    className="input-recessed"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deadline" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Deadline (Optional)</label>
                  <input
                    type="date"
                    id="deadline"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleChange}
                    className="input-recessed"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="notes" className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Workspace Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Referred by team lead. Core focus area: concurrency issues."
                  className="input-recessed h-24"
                ></textarea>
              </div>

              <div className="modal-actions-right pt-2 border-zinc-100">
                <button type="button" className="btn btn-secondary text-xs" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-shine text-xs flex items-center gap-1">
                  {initialData ? <Save size={12}/> : <Plus size={12}/>}
                  {initialData ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddJobModal;
