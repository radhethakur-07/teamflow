import React from 'react';
import { Navigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { BrandEmblem } from '../common/BrandEmblem.jsx';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bone flex flex-col items-center justify-center p-4">
        <div className="bg-stone-100 border border-stone-400 rounded-[12px] shadow-soft p-7 text-center space-y-4 max-w-xs w-full">
          <div className="flex justify-center">
            <BrandEmblem size={44} />
          </div>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base text-ink">
              Opening workspace…
            </h3>
            <p className="text-xs text-ink-500">
              Checking active session and workspace access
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
