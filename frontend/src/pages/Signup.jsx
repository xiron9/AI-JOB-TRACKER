import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, Terminal, User, Mail, Lock, Eye, EyeOff, ChevronDown, AlertCircle, Sparkles, ShieldCheck } from 'lucide-react';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [targetProfile, setTargetProfile] = useState('');
  const [recruitmentStage, setRecruitmentStage] = useState('');
  const [localError, setLocalError] = useState('');
  const { registerUser, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (!name || !email || !password) {
      setLocalError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }

    const res = await registerUser(name, email, password);
    if (res.success) {
      navigate('/login', { state: { signupSuccess: true } });
    } else {
      setLocalError(res.message || 'Registration failed. Check details.');
    }
  };

  const features = [
    {
      icon: <Briefcase size={18} />,
      title: 'SMART TRACKING',
      sub: 'CENTRALIZED JOB APPLICATIONS MATRIX',
    },
    {
      icon: <Cpu size={18} />,
      title: 'AI ANALYSIS',
      sub: 'PARSE DESCRIPTION VECTOR SKILL GAPS',
    },
    {
      icon: <Terminal size={18} />,
      title: 'CRACK THE OA',
      sub: 'ROLE-SPECIFIC INTERVIEW GENERATION ENGINE',
    },
  ];

  return (
    <div className="auth-page-wrapper">
      <motion.div
        className="auth-split-card"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28, delay: 0.05 }}
      >
        {/* ─── LEFT COLUMN: Brand & Value Props ─── */}
        <div className="auth-split-left">
          <div className="auth-left-inner">
            {/* Badge Icon */}
            <div className="auth-brand-badge">
              <Sparkles size={22} strokeWidth={2.2} />
            </div>

            {/* Headline */}
            <h1 className="auth-mega-headline">
              JOIN<br />THE ELITE
            </h1>

            {/* Feature Rows */}
            <div className="auth-features-list">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  className="auth-feature-row"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
                >
                  <div className="auth-feature-icon">{f.icon}</div>
                  <div className="auth-feature-text">
                    <span className="auth-feature-title">{f.title}</span>
                    <span className="auth-feature-sub">{f.sub}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom secure label */}
            <div className="auth-secure-label">
              <ShieldCheck size={13} />
              <span>SECURE APPLICANT PORTAL</span>
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: Signup Form ─── */}
        <div className="auth-split-right">
          <div className="auth-right-inner">
            {/* Form Heading */}
            <div className="auth-form-heading">
              <h2 className="auth-form-title">START JOURNEY</h2>
              <div className="auth-title-underline"></div>
              <p className="auth-form-welcome">CREATE YOUR APPLICANT IDENTITY</p>
            </div>

            {/* Error Alert */}
            {localError && (
              <motion.div
                className="auth-error-alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle size={13} />
                <span>{localError}</span>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="auth-form-body">
              <div className="auth-field-group">
                <label htmlFor="signup-name" className="auth-field-label">APPLICANT NAME</label>
                <div className="auth-input-shell">
                  <User size={16} className="auth-input-icon" />
                  <input
                    type="text"
                    id="signup-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="auth-input"
                    autoComplete="name"
                  />
                </div>
              </div>

              <div className="auth-field-group">
                <label htmlFor="signup-email" className="auth-field-label">EMAIL ADDRESS</label>
                <div className="auth-input-shell">
                  <Mail size={16} className="auth-input-icon" />
                  <input
                    type="email"
                    id="signup-email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="auth-input"
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="auth-field-group">
                <label htmlFor="signup-password" className="auth-field-label">PASSWORD</label>
                <div className="auth-input-shell">
                  <Lock size={16} className="auth-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signup-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="auth-input auth-input-password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="auth-eye-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Dual Dropdown Row */}
              <div className="auth-dropdown-row">
                <div className="auth-field-group auth-field-half">
                  <label htmlFor="signup-profile" className="auth-field-label">TARGET PROFILE</label>
                  <div className="auth-select-shell">
                    <select
                      id="signup-profile"
                      value={targetProfile}
                      onChange={(e) => setTargetProfile(e.target.value)}
                      className="auth-select"
                    >
                      <option value="" disabled>Select role...</option>
                      <option value="Software Engineer">Software Engineer</option>
                      <option value="Frontend Dev">Frontend Dev</option>
                      <option value="Backend Dev">Backend Dev</option>
                      <option value="Full Stack">Full Stack</option>
                    </select>
                    <ChevronDown size={14} className="auth-select-chevron" />
                  </div>
                </div>

                <div className="auth-field-group auth-field-half">
                  <label htmlFor="signup-stage" className="auth-field-label">RECRUITMENT STAGE</label>
                  <div className="auth-select-shell">
                    <select
                      id="signup-stage"
                      value={recruitmentStage}
                      onChange={(e) => setRecruitmentStage(e.target.value)}
                      className="auth-select"
                    >
                      <option value="" disabled>Select stage...</option>
                      <option value="Wishlist">Wishlist</option>
                      <option value="Active Hunter">Active Hunter</option>
                      <option value="Interview Ready">Interview Ready</option>
                    </select>
                    <ChevronDown size={14} className="auth-select-chevron" />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="auth-submit-btn"
              >
                {loading ? (
                  <span className="auth-btn-loading">
                    <span className="auth-spinner"></span>
                    COMPILING...
                  </span>
                ) : (
                  'CREATE PROFILE >'
                )}
              </button>
            </form>

            {/* Switch Link */}
            <div className="auth-switch-link">
              <span>ALREADY A MEMBER?</span>
              <Link to="/login">SIGN IN</Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
