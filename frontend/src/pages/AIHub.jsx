import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import * as aiService from '../services/aiApi';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Wand2, Check, AlertTriangle, HelpCircle, FileText, 
  Briefcase, ChevronDown, Sparkles, BookOpen, AlertCircle 
} from 'lucide-react';

const AIHub = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('analyzer');

  // ==========================================
  // STATE & LOGIC: Tab 1 (JD Analyzer)
  // ==========================================
  const [jdText, setJdText] = useState('');
  const [analyzerLoading, setAnalyzerLoading] = useState(false);
  const [analyzerReport, setAnalyzerReport] = useState(null);
  const [analyzerError, setAnalyzerError] = useState('');

  const jdTemplates = {
    swe: `Google is seeking a Software Engineer Intern to build high-performance products. 
    Requirements:
    - Currently pursuing a Bachelor's, Master's, or PhD in Computer Science or related fields.
    - Strong experience in JavaScript, Python, Java, or C++.
    - Experience building web applications using React, HTML5, and CSS3.
    - Knowledge of REST API design and relational database architectures.
    - Familiarity with containerization tools like Docker and cloud services (AWS or GCP).
    - Strong understanding of Data Structures and Algorithms.`,
    
    pm: `Notion is looking for an Associate Product Manager Intern.
    Responsibilities:
    - Help define and execute the product roadmap for collaboration features.
    - Work closely with engineering, design, and analytics to ship products.
    - Gather quantitative data to measure launch performance and candidate behaviors.
    Requirements:
    - Strong written and verbal communication skills.
    - Experience working with collaboration software or building personal products.
    - Familiarity with SQL and data visualization tools (Amplitude, Tableau).
    - Passion for design and crafting simple, intuitive interfaces.`,
    
    da: `Stripe is looking for a Data Analyst.
    Requirements:
    - Pursuing or completed degree in Statistics, Mathematics, Economics, or Computer Science.
    - Expert SQL skills to query database tables and extract insights.
    - High proficiency with Python or R for statistical programming.
    - Familiarity with financial transactions, merchant behaviors, or security operations.
    - Knowledge of cloud databases (Snowflake, AWS Redshift) and version control (Git).`
  };

  const handleLoadTemplate = (key) => {
    setJdText(jdTemplates[key] || '');
    setAnalyzerReport(null);
    setAnalyzerError('');
  };

  const handleAnalyzeJD = async () => {
    if (!jdText.trim()) {
      alert('Please paste a job description first.');
      return;
    }

    try {
      setAnalyzerLoading(true);
      setAnalyzerError('');
      setAnalyzerReport(null);
      const res = await aiService.analyzeJD(jdText);
      if (res.success) {
        setAnalyzerReport(res.data);
      } else {
        setAnalyzerError('Failed to evaluate the job description.');
      }
    } catch (err) {
      console.error(err);
      setAnalyzerError('Connection to Gemini service failed.');
    } finally {
      setAnalyzerLoading(false);
    }
  };

  const getRingOffset = (score) => {
    const circumference = 213.63;
    return circumference - (score / 100) * circumference;
  };

  // ==========================================
  // STATE & LOGIC: Tab 2 (Interview Prep)
  // ==========================================
  const [role, setRole] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [prepLoading, setPrepLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [prepError, setPrepError] = useState('');
  const [activeQuestionId, setActiveQuestionId] = useState(null);

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam) {
      setRole(roleParam);
      setActiveTab('prep');
    }
  }, [searchParams]);

  const handleGeneratePrep = async (e) => {
    e.preventDefault();
    if (!role.trim()) {
      alert('Please enter a target job role.');
      return;
    }

    try {
      setPrepLoading(true);
      setPrepError('');
      setQuestions([]);
      setActiveQuestionId(null);
      
      const res = await aiService.generateInterviewQuestions(role, difficulty);
      if (res.success) {
        setQuestions(res.data);
        if (res.data.length > 0) {
          setActiveQuestionId(res.data[0].id || 1);
        }
      } else {
        setPrepError('Failed to generate interview simulation.');
      }
    } catch (err) {
      console.error(err);
      setPrepError('Connection to Gemini preparation service failed.');
    } finally {
      setPrepLoading(false);
    }
  };

  const toggleQuestion = (id) => {
    setActiveQuestionId(activeQuestionId === id ? null : id);
  };

  const getPrepBadgeClass = (type) => {
    switch (type) {
      case 'Technical': return 'tag-wishlist'; // zinc-700
      case 'Behavioral': return 'tag-applied'; // zinc-500
      case 'HR': return 'tag-selected'; // orange-400
      case 'Follow-Up': return 'tag-oa'; // orange-500
      default: return 'tag-applied';
    }
  };

  return (
    <div className="dashboard-layout select-none">
      <Sidebar />
      <main className="app-content">
        {/* Header Block */}
        <header className="view-header">
          <div>
            <h2 className="view-title headline-contrast">AI Co-Pilot Hub</h2>
            <p className="font-mono text-[10.5px] text-zinc-400 mt-1">[ CLUSTER: Gemini Pro Core Engine ]</p>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="flex bg-obsidian border border-zinc-800/60 rounded-md p-1 mb-6 max-w-xs">
          <button 
            className={`flex-1 py-1.5 px-3 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${activeTab === 'analyzer' ? 'bg-primary text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
            onClick={() => setActiveTab('analyzer')}
          >
            JD Analyzer
          </button>
          <button 
            className={`flex-1 py-1.5 px-3 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${activeTab === 'prep' ? 'bg-primary text-white' : 'text-zinc-400 hover:text-zinc-200'}`}
            onClick={() => setActiveTab('prep')}
          >
            Interview Prep
          </button>
        </div>

        {/* Tab 1: JD Analyzer */}
        {activeTab === 'analyzer' && (
          <div className="analyzer-grid pt-2">
            {/* Input Ingest Area */}
            <div className="workspace-panel p-6 flex flex-col gap-4">
              <div className="editor-header">
                <span className="font-mono text-[11px] tracking-wider text-zinc-400">[ INGESTION BLOCK ]</span>
                <div className="editor-templates flex items-center gap-1.5">
                  <span className="font-mono text-[10px] text-zinc-500">Templates:</span>
                  <button className="btn-template" onClick={() => handleLoadTemplate('swe')}>Google SWE</button>
                  <button className="btn-template" onClick={() => handleLoadTemplate('pm')}>Notion APM</button>
                  <button className="btn-template" onClick={() => handleLoadTemplate('da')}>Stripe DA</button>
                </div>
              </div>
              
              <textarea
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the full job posting details, requirements list, or description text here to scan profile alignment..."
                className="input-recessed analyzer-textarea"
              ></textarea>
              
              <button 
                className="btn btn-primary w-full btn-shine text-xs font-semibold uppercase tracking-wider py-3.5 flex items-center justify-center gap-1.5" 
                onClick={handleAnalyzeJD}
                disabled={analyzerLoading}
              >
                {analyzerLoading ? (
                  <>
                    <div className="spinner spinner-white"></div>
                    Parsing JD parameters...
                  </>
                ) : (
                  <>
                    <Wand2 size={14} /> Scan Job Description
                  </>
                )}
              </button>
            </div>

            {/* Ingestion Report & Score */}
            <div className="analyzer-results-wrapper">
              {analyzerError && <div className="alert alert-danger font-mono text-xs">{analyzerError}</div>}

              {!analyzerReport && !analyzerLoading && !analyzerError && (
                <div className="placeholder-results workspace-panel p-12">
                  <Cpu size={32} className="placeholder-icon text-zinc-500 mb-2" />
                  <h4 className="font-bold text-sm text-zinc-300">Analysis Telemetry Offline</h4>
                  <p className="text-[11px] text-zinc-500 font-mono mt-1">[ Ingest a job description in the left panel to scan fit matches ]</p>
                </div>
              )}

              {analyzerLoading && (
                <div className="placeholder-results workspace-panel p-12">
                  <div className="spinner mb-2"></div>
                  <h4 className="font-bold text-sm text-zinc-300">Processing JD Ingest Vector...</h4>
                  <p className="text-[11px] text-zinc-500 font-mono mt-1">[ Scanning keywords • Mapping database skills gaps ]</p>
                </div>
              )}

              {analyzerReport && (
                <div className="workspace-panel p-6 flex flex-col gap-6 animate-fade-in">
                  {/* Progress Ring Card */}
                  <div className="report-score-section">
                    <div className="fit-score-circle">
                      <svg className="progress-ring score-circle-svg" width="80" height="80">
                        <circle className="progress-ring-bg score-ring-bg" strokeWidth="5" fill="transparent" r="34" cx="40" cy="40" />
                        <circle 
                          className="progress-ring-indicator score-ring-indicator" 
                          stroke="var(--color-primary)" 
                          strokeWidth="5" 
                          strokeDasharray="213.63" 
                          strokeDashoffset={getRingOffset(analyzerReport.matchScore)} 
                          fill="transparent" 
                          r="34" 
                          cx="40" 
                          cy="40" 
                        />
                      </svg>
                      <div className="fit-score-text">
                        <span className="score-num font-mono">{analyzerReport.matchScore}%</span>
                        <span className="score-label">MATCH</span>
                      </div>
                    </div>
                    <div className="report-header-info">
                      <h4 className="font-bold text-sm text-zinc-100">Gemini Fit Assessment Complete</h4>
                      <p className={`tag-match-status font-mono text-[10px] mt-1 ${analyzerReport.matchScore >= 80 ? 'text-orange-400' : 'text-zinc-400'}`}>
                        {analyzerReport.matchScore >= 80 ? '[ STABLE PROFILE MATCH ]' : '[ MODERATE PROFILE GAP ]'}
                      </p>
                    </div>
                  </div>

                  {/* Keywords */}
                  <div className="report-section">
                    <h5 className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-3">
                      <FileText size={12} /> Key Keywords Identified
                    </h5>
                    <div className="tag-cloud">
                      {analyzerReport.keywords?.map((kw, i) => (
                        <span key={i} className="font-mono text-[11px] bg-zinc-900 border border-zinc-800 rounded px-2 py-0.5 text-zinc-300">{kw}</span>
                      ))}
                    </div>
                  </div>

                  {/* Match Skills vs Missing Skills */}
                  <div className="matrix-grid">
                    <div className="matrix-col matrix-col-left bg-zinc-900/40">
                      <h5 className="matrix-title text-orange-400">
                        <Check size={11} /> Match Skills
                      </h5>
                      <div className="flex flex-col gap-1.5">
                        {analyzerReport.strongSkills?.map((s, i) => (
                          <div key={i} className="font-mono text-[11px] text-zinc-300 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="matrix-col matrix-col-right bg-zinc-900/10">
                      <h5 className="matrix-title text-zinc-400">
                        <AlertTriangle size={11} /> Skills Gaps
                      </h5>
                      <div className="flex flex-col gap-1.5">
                        {analyzerReport.missingSkills?.map((s, i) => (
                          <div key={i} className="font-mono text-[11px] text-zinc-300 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Recommended Learning */}
                  <div className="report-section">
                    <h5 className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-3">
                      <HelpCircle size={12} /> Recommended Learning Vectors
                    </h5>
                    <div className="monospace-block">
                      {analyzerReport.recommendedLearning?.map((tip, i) => (
                        <div key={i} className="mb-1.5 last:mb-0">• {tip}</div>
                      ))}
                    </div>
                  </div>

                  {/* Resume Tailoring Tips */}
                  <div className="report-section border-none pb-0">
                    <h5 className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-3">
                      <Wand2 size={12} /> Resume Alignment Vectors
                    </h5>
                    <div className="monospace-block">
                      {analyzerReport.tailoringTips?.map((tip, i) => (
                        <div key={i} className="mb-1.5 last:mb-0">• {tip}</div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Interview Prep */}
        {activeTab === 'prep' && (
          <div className="interviewer-layout pt-2 flex flex-col gap-6">
            {/* Input Config Strip */}
            <div className="workspace-panel p-6">
              <form onSubmit={handleGeneratePrep} className="inline-input-form">
                <div className="form-group flex-grow">
                  <label htmlFor="role-input" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Target Job Role</label>
                  <div className="input-wrapper">
                    <Briefcase size={16} className="input-icon text-zinc-500" />
                    <input
                      type="text"
                      id="role-input"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Frontend Engineer, Associate Product Manager"
                      className="input-recessed pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="form-group flex-shrink">
                  <label htmlFor="difficulty-select" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Complexity</label>
                  <select
                    id="difficulty-select"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="input-recessed select-block cursor-pointer"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary btn-shine text-xs font-semibold uppercase tracking-wider py-3 flex items-center gap-1.5" disabled={prepLoading}>
                  {prepLoading ? 'Simulating...' : 'Generate Qs'}
                </button>
              </form>
            </div>

            {/* Questions list */}
            <div className="questions-output-container">
              {prepError && <div className="alert alert-danger font-mono text-xs">{prepError}</div>}

              {questions.length === 0 && !prepLoading && !prepError && (
                <div className="placeholder-results workspace-panel p-12">
                  <Sparkles size={32} className="placeholder-icon text-zinc-500 mb-2" />
                  <h4 className="font-bold text-sm text-zinc-300">Q&A Simulation Offline</h4>
                  <p className="text-[11px] text-zinc-500 font-mono mt-1">[ Input a target role above to compile practice questions ]</p>
                </div>
              )}

              {prepLoading && (
                <div className="placeholder-results workspace-panel p-12">
                  <div className="spinner mb-2"></div>
                  <h4 className="font-bold text-sm text-zinc-300">Compiling Role Simulation...</h4>
                  <p className="text-[11px] text-zinc-500 font-mono mt-1">[ Ingesting vectors • Generating technical and behavioral prompts ]</p>
                </div>
              )}

              {questions.length > 0 && (
                <div className="animate-fade-in flex flex-col gap-3">
                  <h4 className="font-mono text-zinc-400 text-xs mb-1 uppercase tracking-wider">
                    [ Practice Questions for {role} • {difficulty} ]
                  </h4>

                  <div className="flex flex-col gap-3">
                    {questions.map((q) => {
                      const isOpen = activeQuestionId === q.id;
                      return (
                        <div key={q.id} className="qa-accordion border-zinc-800/60">
                          {/* Accordion header inverts color on active open */}
                          <button 
                            className={`qa-accordion-header transition-all duration-300 ${isOpen ? 'active bg-obsidian text-white border-primary' : 'text-zinc-300 hover:bg-zinc-900/50 hover:text-white'}`}
                            onClick={() => toggleQuestion(q.id)}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`badge-capsule border text-[9px] ${isOpen ? 'border-zinc-700 text-zinc-400 bg-zinc-900/50' : getPrepBadgeClass(q.type)}`}>
                                {q.type}
                              </span>
                              <span className="text-[13.5px] font-bold">{q.question}</span>
                            </div>
                            <ChevronDown size={14} className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-zinc-500'}`} />
                          </button>
                          
                          {/* Content panel */}
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2, ease: 'easeInOut' }}
                                className="overflow-hidden"
                              >
                                <div className="qa-accordion-content">
                                  <div className="answer-section">
                                    <h5 className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                                      <BookOpen size={12} /> Suggested Model Response
                                    </h5>
                                    <p className="text-zinc-200 text-xs leading-normal font-mono bg-obsidian p-4 border border-zinc-800/80 rounded-md">
                                      {q.answer}
                                    </p>
                                  </div>
                                  {q.tips && (
                                    <div className="tips-section bg-zinc-900/30 border-zinc-800 mt-2">
                                      <h5 className="font-mono text-[9.5px] uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1.5">
                                        <AlertCircle size={12} /> AI Evaluation Parameters
                                      </h5>
                                      <p className="text-[11px] text-zinc-400 font-mono italic">
                                        {q.tips}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AIHub;
