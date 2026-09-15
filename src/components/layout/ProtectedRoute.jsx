import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CardSkeleton } from '../common/LoadingSkeleton';

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, loading, role } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-rail-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <CardSkeleton />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role permissions if specified
  if (requiredRole) {
    const roleRanks = { passenger: 1, operator: 2, admin: 3 };
    const userRank = roleRanks[role] || 1;
    const requiredRank = roleRanks[requiredRole] || 1;

    if (userRank < requiredRank) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
