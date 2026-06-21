import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Terminal, Tag, Calendar, Sparkles } from 'lucide-react';

const AddPlacementVectorModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  // Local states for inputs
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('Remote');
  const [salary, setSalary] = useState('');
  const [jobLink, setJobLink] = useState('');
  const [status, setStatus] = useState('Applied');
  
  // Temporal matrix
  const [appliedDate, setAppliedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [oaSchedule, setOaSchedule] = useState('');
  const [interviewSchedule, setInterviewSchedule] = useState('');
  const [deadline, setDeadline] = useState('');

  // Skills stack
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]);

  // Dossier notes
  const [notesText, setNotesText] = useState('');

  // Helpers to deserialize notes on open
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setCompany(initialData.company || '');
        setRole(initialData.role || '');
        setLocation(initialData.location || 'Remote');
        setSalary(initialData.salary || '');
        setJobLink(initialData.jobLink || '');
        setStatus(initialData.status || 'Applied');
        
        // Ingestion Date
        if (initialData.appliedDate) {
          setAppliedDate(new Date(initialData.appliedDate).toISOString().split('T')[0]);
        } else {
          setAppliedDate(new Date().toISOString().split('T')[0]);
        }

        // Deadline
        if (initialData.deadline) {
          setDeadline(new Date(initialData.deadline).toISOString().split('T')[0]);
        } else {
          setDeadline('');
        }

        // Parse custom notes structure
        const parsed = deserializeNotes(initialData.notes);
        setOaSchedule(parsed.oaSchedule || '');
        setInterviewSchedule(parsed.interviewSchedule || '');
        setSkills(parsed.skills || []);
        setNotesText(parsed.baseNotes || '');
      } else {
        // Reset states
        setCompany('');
        setRole('');
        setLocation('Remote');
        setSalary('');
        setJobLink('');
        setStatus('Applied');
        setAppliedDate(new Date().toISOString().split('T')[0]);
        setOaSchedule('');
        setInterviewSchedule('');
        setDeadline('');
        setSkills([]);
        setNotesText('');
      }
    }
  }, [initialData, isOpen]);

  // Serializer / Deserializer helpers
  const serializeNotes = (oaDate, interviewDate, skillsArr, baseNotes) => {
    const parts = [];
    if (oaDate) parts.push(`[OA SCHEDULE: ${oaDate}]`);
    if (interviewDate) parts.push(`[INTERVIEW SCHEDULE: ${interviewDate}]`);
    if (skillsArr && skillsArr.length > 0) parts.push(`[REQUIRED SKILLS: ${skillsArr.join(', ')}]`);
    if (baseNotes) parts.push(baseNotes.trim());
    return parts.join('\n');
  };

  const deserializeNotes = (notesString) => {
    const result = {
      oaSchedule: '',
      interviewSchedule: '',
      skills: [],
      baseNotes: ''
    };
    if (!notesString) return result;

    const oaMatch = notesString.match(/\[OA SCHEDULE:\s*(.*?)\]/);
    if (oaMatch) result.oaSchedule = oaMatch[1];

    const interviewMatch = notesString.match(/\[INTERVIEW SCHEDULE:\s*(.*?)\]/);
    if (interviewMatch) result.interviewSchedule = interviewMatch[1];

    const skillsMatch = notesString.match(/\[REQUIRED SKILLS:\s*(.*?)\]/);
    if (skillsMatch) {
      result.skills = skillsMatch[1]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    let cleaned = notesString;
    cleaned = cleaned.replace(/\[OA SCHEDULE:\s*.*?\]\n?/g, '');
    cleaned = cleaned.replace(/\[INTERVIEW SCHEDULE:\s*.*?\]\n?/g, '');
    cleaned = cleaned.replace(/\[REQUIRED SKILLS:\s*.*?\]\n?/g, '');
    result.baseNotes = cleaned.trim();

    return result;
  };

  // Add tag interactively
  const handleSkillKeyDown = (e) => {
    if (e.key === ' ' || e.key === ',') {
      e.preventDefault();
      const cleanInput = skillInput.trim().replace(/,$/, '');
      if (cleanInput && !skills.includes(cleanInput)) {
        setSkills((prev) => [...prev, cleanInput]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (indexToRemove) => {
    setSkills((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) {
      alert('Company name and Target role are required parameters.');
      return;
    }

    // Serialize dates and skills into the notes block
    const notesPayload = serializeNotes(oaSchedule, interviewSchedule, skills, notesText);

    const payload = {
      company: company.trim(),
      role: role.trim(),
      location: location.trim(),
      salary: salary.trim(),
      jobLink: jobLink.trim(),
      status,
      appliedDate,
      deadline: deadline || null,
      notes: notesPayload
    };

    onSubmit(payload);
    onClose();
  };

  // Dynamic CSS status tags based on selected value
  const getStatusChipClass = (val) => {
    switch (val) {
      case 'Wishlist': return 'tag-wishlist';
      case 'Applied': return 'tag-applied';
      case 'OA Scheduled': return 'tag-oa';
      case 'OA Cleared': return 'tag-oa bg-amber-900 border-amber-700 text-amber-350';
      case 'Interview': return 'tag-interview';
      case 'Selected': return 'tag-selected';
      case 'Rejected': return 'tag-rejected';
      default: return 'tag-applied';
    }
  };

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { scale: 0.94, opacity: 0, y: 16 },
    visible: { 
      scale: 1, 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 300, damping: 26 }
    },
    exit: { 
      scale: 0.94, 
      opacity: 0, 
      y: 12,
      transition: { duration: 0.15, ease: 'easeIn' }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center select-none overflow-y-auto py-8">
          
          {/* Backdrop Overlay */}
          <motion.div 
            className="fixed inset-0 bg-black/65 backdrop-blur-md"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
          />

          {/* Modal Container Body */}
          <motion.div 
            className="relative w-full max-w-4xl border rounded-xl p-8 shadow-2xl z-[260] mx-4 overflow-hidden"
            style={{ 
              backgroundColor: 'var(--panel-bg)', 
              borderColor: 'var(--border-color)',
              color: 'var(--text-base)'
            }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Absolute-positioned blueprint crosshairs (+) */}
            <div className="absolute top-2 left-2 text-[10px] font-mono text-primary font-bold pointer-events-none opacity-40 select-none">+</div>
            <div className="absolute top-2 right-2 text-[10px] font-mono text-primary font-bold pointer-events-none opacity-40 select-none">+</div>
            <div className="absolute bottom-2 left-2 text-[10px] font-mono text-primary font-bold pointer-events-none opacity-40 select-none">+</div>
            <div className="absolute bottom-2 right-2 text-[10px] font-mono text-primary font-bold pointer-events-none opacity-40 select-none">+</div>

            {/* Header section */}
            <div className="flex justify-between items-start mb-6 border-b pb-4" style={{ borderColor: 'var(--border-grid)' }}>
              <div>
                <h2 className="text-xl md:text-2xl font-black tracking-tighter uppercase font-sans" style={{ color: 'var(--text-base)' }}>
                  {initialData ? 'INITIALIZE PLACEMENT UPDATE' : 'INITIALIZE PLACEMENT VECTOR'}
                </h2>
                <p className="font-mono text-[9.5px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  [ SYS_LINK: WORKSPACE CORE LOG ]
                </p>
              </div>
              <button 
                onClick={onClose} 
                className="p-1 rounded-full hover:bg-zinc-800/10 transition-all cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Abort position modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
              
              {/* Balanced 2-column layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* ─── COLUMN A: ENTITY TELEMETRY & STAGING (Left) ─── */}
                <div className="flex flex-col gap-5">
                  
                  {/* SECTION 1: COMPANY DATA ARCHIVE */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-mono text-[10px] tracking-wider uppercase font-bold flex items-center gap-1.5 border-b pb-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-grid)' }}>
                      <Terminal size={11} className="text-primary" /> SECTION 01: COMPANY DATA ARCHIVE
                    </h3>

                    {/* Company Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-company" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        COMPANY NAME *
                      </label>
                      <input
                        type="text"
                        id="modal-company"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Google, Stripe, Vercel"
                        className="modal-input-theme"
                      />
                    </div>

                    {/* Target Role */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-role" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        TARGET ROLE *
                      </label>
                      <input
                        type="text"
                        id="modal-role"
                        required
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="SDE Intern"
                        className="modal-input-theme"
                      />
                    </div>

                    {/* Geographic Location & Salary Package (Flex Row) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-location" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          GEOGRAPHIC LOCATION
                        </label>
                        <input
                          type="text"
                          id="modal-location"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Bangalore, SF"
                          className="modal-input-theme"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-salary" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          PACKAGE COMPENSATION (CTC)
                        </label>
                        <input
                          type="text"
                          id="modal-salary"
                          value={salary}
                          onChange={(e) => setSalary(e.target.value)}
                          placeholder="12 LPA, $120k / yr"
                          className="modal-input-theme"
                        />
                      </div>
                    </div>

                    {/* Source Link */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-joblink" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        SOURCE JOB VECTOR LINK
                      </label>
                      <input
                        type="url"
                        id="modal-joblink"
                        value={jobLink}
                        onChange={(e) => setJobLink(e.target.value)}
                        placeholder="https://careers.google.com/jobs/..."
                        className="modal-input-theme"
                      />
                    </div>
                  </div>

                  {/* SECTION 2: VECTOR RECRUITMENT STATUS */}
                  <div className="flex flex-col gap-4 mt-1">
                    <h3 className="font-mono text-[10px] tracking-wider uppercase font-bold flex items-center gap-1.5 border-b pb-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-grid)' }}>
                      <Sparkles size={11} className="text-primary" /> SECTION 02: VECTOR RECRUITMENT STATUS
                    </h3>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="flex-grow flex flex-col gap-1.5">
                        <label htmlFor="modal-status" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          CURRENT APPLICATION PIPELINE STAGE
                        </label>
                        <select
                          id="modal-status"
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                          className="modal-input-theme cursor-pointer"
                        >
                          <option value="Wishlist" className="modal-option-theme">Wishlist</option>
                          <option value="Applied" className="modal-option-theme">Applied</option>
                          <option value="OA Scheduled" className="modal-option-theme">OA Scheduled</option>
                          <option value="OA Cleared" className="modal-option-theme">OA Cleared</option>
                          <option value="Interview" className="modal-option-theme">Interview</option>
                          <option value="Selected" className="modal-option-theme">Selected</option>
                          <option value="Rejected" className="modal-option-theme">Rejected</option>
                        </select>
                      </div>

                      {/* Micro visual indicator of selected status */}
                      <div className="sm:pt-5 flex items-center">
                        <span className={`badge-capsule border text-[10px] py-2 px-4 rounded-md font-mono text-center flex items-center justify-center h-10 w-full sm:w-[130px] font-bold shadow-md transition-all duration-200 ${getStatusChipClass(status)}`}>
                          {status}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* ─── COLUMN B: TEMPORAL MATRIX & INTERACTIVE SEGMENTATION (Right) ─── */}
                <div className="flex flex-col gap-5">
                  
                  {/* SECTION 3: SYSTEM LOG TIME STAMPS */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-mono text-[10px] tracking-wider uppercase font-bold flex items-center gap-1.5 border-b pb-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-grid)' }}>
                      <Calendar size={11} className="text-primary" /> SECTION 03: SYSTEM LOG TIME STAMPS
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Ingestion Date */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-applied-date" className="font-mono text-[8.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          APPLICATION INGESTION DATE
                        </label>
                        <input
                          type="date"
                          id="modal-applied-date"
                          required
                          value={appliedDate}
                          onChange={(e) => setAppliedDate(e.target.value)}
                          className="modal-input-theme"
                        />
                      </div>

                      {/* OA Schedule */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-oa-date" className="font-mono text-[8.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          ONLINE ASSESSMENT (OA) SCHEDULE
                        </label>
                        <input
                          type="date"
                          id="modal-oa-date"
                          value={oaSchedule}
                          onChange={(e) => setOaSchedule(e.target.value)}
                          className="modal-input-theme"
                        />
                      </div>

                      {/* Interview Schedule */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-interview-date" className="font-mono text-[8.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          INTERVIEW BLOCK SCHEDULING
                        </label>
                        <input
                          type="date"
                          id="modal-interview-date"
                          value={interviewSchedule}
                          onChange={(e) => setInterviewSchedule(e.target.value)}
                          className="modal-input-theme"
                        />
                      </div>

                      {/* Deadline Threshold */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="modal-deadline-date" className="font-mono text-[8.5px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                          CLOSURE DEADLINE THRESHOLD
                        </label>
                        <input
                          type="date"
                          id="modal-deadline-date"
                          value={deadline}
                          onChange={(e) => setDeadline(e.target.value)}
                          className="modal-input-theme"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SECTION 4: AI SEMANTIC REQUISITIONS */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-mono text-[10px] tracking-wider uppercase font-bold flex items-center gap-1.5 border-b pb-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-grid)' }}>
                      <Tag size={11} className="text-primary" /> SECTION 04: AI SEMANTIC REQUISITIONS
                    </h3>

                    <div className="flex flex-col gap-2.5">
                      <label htmlFor="modal-skills" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        REQUIRED SKILLS VECTOR SET (Press Space / Comma)
                      </label>
                      <div 
                        className="w-full border rounded-md p-2 flex flex-wrap gap-2 items-center transition-colors text-xs"
                        style={{
                          backgroundColor: 'var(--input-bg)',
                          borderColor: 'var(--input-border)',
                        }}
                      >
                        {/* Render Tag Stack */}
                        {skills.map((skill, index) => (
                          <span 
                            key={index} 
                            className="inline-flex items-center gap-1 border font-mono text-[10px] py-0.5 px-2 rounded-sm"
                            style={{
                              backgroundColor: 'var(--focus-bg)',
                              borderColor: 'var(--border-color)',
                              color: 'var(--text-base)',
                            }}
                          >
                            {skill}
                            <button 
                              type="button" 
                              onClick={() => removeSkill(index)} 
                              className="hover:text-red-400 cursor-pointer p-0.5 flex items-center justify-center rounded-full hover:bg-zinc-700/20"
                            >
                              <X size={9} />
                            </button>
                          </span>
                        ))}
                        
                        <input
                          type="text"
                          id="modal-skills"
                          value={skillInput}
                          onChange={(e) => setSkillInput(e.target.value)}
                          onKeyDown={handleSkillKeyDown}
                          placeholder={skills.length === 0 ? "e.g. React, Node, SQL..." : ""}
                          className="flex-grow bg-transparent border-none text-xs focus:outline-none p-1 min-w-[80px]"
                          style={{ color: 'var(--input-text)' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* SECTION 5: STRUCTURAL COMPANY DOSSIER */}
                  <div className="flex flex-col gap-4">
                    <h3 className="font-mono text-[10px] tracking-wider uppercase font-bold flex items-center gap-1.5 border-b pb-1" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-grid)' }}>
                      <Terminal size={11} className="text-primary" /> SECTION 05: STRUCTURAL COMPANY DOSSIER
                    </h3>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="modal-notes" className="font-mono text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        CORE RUNTIME NOTES
                      </label>
                      <textarea
                        id="modal-notes"
                        value={notesText}
                        onChange={(e) => setNotesText(e.target.value)}
                        placeholder="Asked DSA heavily, Focus on Graphs. Recruiter call on Wednesday."
                        className="modal-input-theme h-[84px] resize-none"
                      />
                    </div>
                  </div>

                </div>

              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 mt-4 border-t pt-5" style={{ borderColor: 'var(--border-grid)' }}>
                <button 
                  type="button" 
                  onClick={onClose} 
                  className="btn btn-secondary w-full sm:w-auto font-mono text-[11px] uppercase tracking-wider text-center"
                >
                  ABORT POSITION
                </button>
                <button 
                  type="submit" 
                  className="w-full sm:w-auto px-6 py-2.5 rounded-md bg-primary hover:bg-primary-hover text-white transition-all font-sans font-bold text-[11.5px] uppercase tracking-wider text-center cursor-pointer flex items-center justify-center gap-1 hover:-translate-y-[1px] active:translate-y-0 hover:shadow-[0_4px_12px_rgba(208,105,69,0.25)]"
                >
                  {initialData ? 'DEPLOY PLACEMENT UPDATE →' : 'DEPLOY PLACEMENT VECTOR →'}
                </button>
              </div>

            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddPlacementVectorModal;
