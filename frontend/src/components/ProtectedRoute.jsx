import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="app-loading-screen select-none bg-ivory">
        <div className="spinner"></div>
        <p className="font-mono text-xs text-zinc-400 mt-2">[ SYSTEM: VERIFYING CANDIDATE VECTOR... ]</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
