import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, Terminal, Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle, CheckCircle, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState('');
  const { loginUser, loading } = useAuth();
  const { setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const isSignupSuccess = location.state?.signupSuccess;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    
    if (!email || !password) {
      setLocalError('Please fill in all fields.');
      return;
    }

    const res = await loginUser(email, password);
    if (res.success) {
      setTheme('light');
      navigate('/dashboard');
    } else {
      setLocalError(res.message || 'Login failed. Check your credentials.');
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
              MEMBER<br />LOGIN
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

        {/* ─── RIGHT COLUMN: Login Form ─── */}
        <div className="auth-split-right">
          <div className="auth-right-inner">
            {/* Form Heading */}
            <div className="auth-form-heading">
              <h2 className="auth-form-title">LET'S LOG IN</h2>
              <div className="auth-title-underline"></div>
              <p className="auth-form-welcome">WELCOME BACK, APPLICANT</p>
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

            {/* Success Alert */}
            {isSignupSuccess && !localError && (
              <motion.div
                className="auth-success-alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  color: '#16a34a',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  fontWeight: 600
                }}
              >
                <CheckCircle size={13} />
                <span>REGISTRATION SUCCESSFUL. PLEASE SIGN IN.</span>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="auth-form-body">
              <div className="auth-field-group">
                <label htmlFor="login-email" className="auth-field-label">EMAIL ADDRESS</label>
                <div className="auth-input-shell">
                  <Mail size={16} className="auth-input-icon" />
                  <input
                    type="email"
                    id="login-email"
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
                <label htmlFor="login-password" className="auth-field-label">PASSWORD</label>
                <div className="auth-input-shell">
                  <Lock size={16} className="auth-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="auth-input auth-input-password"
                    autoComplete="current-password"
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

              <button
                type="submit"
                disabled={loading}
                className="auth-submit-btn"
              >
                {loading ? (
                  <span className="auth-btn-loading">
                    <span className="auth-spinner"></span>
                    VERIFYING...
                  </span>
                ) : (
                  'START TRACKING >'
                )}
              </button>
            </form>

            {/* Switch Link */}
            <div className="auth-switch-link">
              <span>NEW TO THE LAB?</span>
              <Link to="/signup">CREATE PROFILE</Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
