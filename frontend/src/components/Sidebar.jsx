import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, KanbanSquare, Cpu, User, LogOut, Sun, Moon } from 'lucide-react';

const Sidebar = () => {
  const { user, logoutUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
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
    <aside className="app-sidebar select-none">
      <div className="user-profile">
        <div className="profile-avatar-premium">
          {user ? getInitials(user.name) : 'JD'}
        </div>
        <div className="user-info">
          <span className="user-name">{user ? user.name : 'Candidate'}</span>
          <span className="user-meta telemetry-mono">Candidate ID: {user ? user._id.slice(-6).toUpperCase() : '000000'}</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard size={14} />
          Overview Dashboard
        </NavLink>
        
        <NavLink 
          to="/applications" 
          className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
        >
          <KanbanSquare size={14} />
          Applications Tracker
        </NavLink>
        
        <NavLink 
          to="/ai-hub" 
          className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
        >
          <Cpu size={14} />
          AI Intelligence Lab
        </NavLink>
        
        <NavLink 
          to="/profile" 
          className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}
        >
          <User size={14} />
          Candidate Profile
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="flex items-center justify-between gap-2">
          <button onClick={handleLogout} className="sidebar-logout-btn flex-grow">
            <LogOut size={14} />
            Sign Out
          </button>
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-md border border-zinc-800/80 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
