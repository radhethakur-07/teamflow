import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { BrandMark } from '../common/BotanicalMotifs.jsx';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-washi-grain flex flex-col items-center justify-center p-4">
        <div className="bg-cream-50 border-2 border-forest-900 rounded-3xl shadow-postal-sm p-6 text-center space-y-3.5 max-w-xs w-full">
          <div className="flex justify-center">
            <BrandMark size={44} variant="forest" />
          </div>
          <div className="space-y-1">
            <h3 className="font-sans font-semibold text-sm text-forest-900">
              Loading your workspace…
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
