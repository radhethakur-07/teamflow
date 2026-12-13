import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-paper-50 flex flex-col items-center justify-center p-4">
        <div className="bg-ochre-100 border-2 border-ink rounded-3xl shadow-clay-lg p-7 text-center space-y-4 max-w-xs w-full">
          <div className="w-14 h-14 bg-signal border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 text-ink flex items-center justify-center font-display text-xl mx-auto">
            TF
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-sm uppercase tracking-wide text-ink">
              Loading Workspace...
            </h3>
            <p className="text-[11px] font-mono text-ink-600">
              Validating session & syncing RBAC
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
