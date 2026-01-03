import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppContextProvider, useAuth } from './context/AppContext';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import ResetPassword from './components/Auth/ResetPassword';
import AdminDashboard from './components/Admin/AdminDashboard';
import UserDashboard from './components/User/UserDashboard';
import ProtectedRoute from './components/ProtectedRoute';

const AppContent = () => {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        // Call logout endpoint
        // await axios.post(`${url}/logout`, {}, {
        //   headers: { Authorization: `Bearer ${token}` }
        // });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      logout();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {isAuthenticated && (
        <nav className="bg-blue-600 text-white p-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Subject Management System</h1>
            <div className="flex items-center gap-4">
              <span>Welcome, {user?.fullName} ({user?.role})</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>
      )}

      <Routes>
        <Route path="/login" element={
          isAuthenticated ? 
          <Navigate to={user?.role === 'Admin' ? '/admin' : '/dashboard'} /> : 
          <Login />
        } />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="Admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute requiredRole="User">
            <UserDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/unauthorized" element={
          <div className="p-6 text-center">
            <h1 className="text-2xl text-red-600">Unauthorized Access</h1>
            <p>You don't have permission to access this page.</p>
          </div>
        } />
        
        <Route path="/" element={
          <Navigate to={
            isAuthenticated ? 
            (user?.role === 'Admin' ? '/admin' : '/dashboard') : 
            '/login'
          } />
        } />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <AppContextProvider>
      <Router>
        <AppContent />
      </Router>
    </AppContextProvider>
  );
}

export default App;