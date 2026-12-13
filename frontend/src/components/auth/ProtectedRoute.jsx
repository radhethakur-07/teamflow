import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-paper-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white border border-paper-200 rounded-2xl shadow-soft p-6 text-center space-y-3.5 max-w-xs w-full">
          <div className="w-10 h-10 bg-signal rounded-xl text-white flex items-center justify-center font-heading font-bold text-base mx-auto animate-pulse">
            TF
          </div>
          <div className="space-y-1">
            <h3 className="font-heading font-semibold text-sm text-ink">
              Loading your workspace...
            </h3>
            <p className="text-xs text-ink-500">
              Validating session and workspace permissions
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
