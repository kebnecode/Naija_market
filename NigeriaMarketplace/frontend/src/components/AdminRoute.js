import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const location = useLocation();

  if (!token) {
    // Store the attempted path for redirect after login
    sessionStorage.setItem('redirectAfterLogin', location.pathname);
    return <Navigate to="/login" replace />;
  }

  // In a real application, you would decode the JWT and check roles
  // For now, we'll just check if the token exists and assume admin access
  // In a production app, you'd verify the user has admin role
  
  // For this demo, we'll just allow access if token exists
  // In a real app, you'd check the user's roles from the token
  return children;
};

export default AdminRoute;