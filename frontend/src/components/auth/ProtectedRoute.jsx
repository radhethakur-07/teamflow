import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { BrandMark } from '../common/BotanicalMotifs.jsx';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen mat-washi flex flex-col items-center justify-center p-4">
        <div className="bg-cream-50 border-[1.5px] border-forest-900 shape-leaf p-7 text-center space-y-3.5 max-w-xs w-full">
          <div className="flex justify-center">
            <BrandMark size={44} variant="forest" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-semibold text-base text-forest-900">
              Opening your studio…
            </h3>
            <p className="text-xs text-ink-500">
              Checking your active session and workspace access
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
