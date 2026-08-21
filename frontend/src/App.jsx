import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ParkingPage from './pages/ParkingPage';
import BookingsPage from './pages/BookingsPage';
import AiAnalysisPage from './pages/AiAnalysisPage';
import AnalyticsPage from './pages/AnalyticsPage';
import PerformancePage from './pages/PerformancePage';
import ProfilePage from './pages/ProfilePage';
import AboutPage from './pages/AboutPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  const { isAuthenticated, isAdmin, loading } = useAuth();
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/');

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Redirect authenticated user away from login/register or root to dashboard
  useEffect(() => {
    if (!loading && isAuthenticated) {
      if (currentPath === '/' || currentPath === '/login' || currentPath === '/register') {
        navigate('/dashboard');
      }
    }
  }, [isAuthenticated, loading, currentPath]);

  if (loading) {
    return (
      <div className="min-h-screen bg-darkBg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brandPrimary border-t-transparent rounded-full animate-spin shadow-glow-teal" />
          <p className="text-sm font-bold text-teal-300">Initializing SmartPark AI...</p>
        </div>
      </div>
    );
  }

  // Determine if showing main app shell (Authenticated user on app pages)
  const isAppShell = isAuthenticated && currentPath !== '/welcome' && currentPath !== '/landing';

  return (
    <div className="min-h-screen bg-darkBg text-slate-100 flex flex-col selection:bg-brandPrimary selection:text-slate-950 font-sans">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {isAppShell ? (
        <div className="flex-1 flex min-h-0">
          <Sidebar currentPath={currentPath} onNavigate={navigate} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {(currentPath === '/dashboard' || currentPath === '/') && <DashboardPage onNavigate={navigate} />}
            {currentPath === '/parking' && <ParkingPage onNavigate={navigate} />}
            {currentPath === '/bookings' && <BookingsPage onNavigate={navigate} />}
            {currentPath === '/ai-analysis' && <AiAnalysisPage onNavigate={navigate} />}
            {currentPath === '/analytics' && <AnalyticsPage onNavigate={navigate} />}
            {currentPath === '/performance' && <PerformancePage onNavigate={navigate} />}
            {currentPath === '/profile' && <ProfilePage onNavigate={navigate} />}
            {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
            {currentPath === '/admin' && (isAdmin ? <AdminPage onNavigate={navigate} /> : <DashboardPage onNavigate={navigate} />)}
            {/* Fallback for any unmatched authenticated path */}
            {!['/dashboard', '/', '/parking', '/bookings', '/ai-analysis', '/analytics', '/performance', '/profile', '/about', '/admin'].includes(currentPath) && (
              <DashboardPage onNavigate={navigate} />
            )}
          </main>
        </div>
      ) : (
        <main className="flex-1">
          {/* Default first view for unauthenticated users is LoginPage */}
          {(!isAuthenticated && (currentPath === '/' || currentPath === '/login')) && <LoginPage onNavigate={navigate} />}
          {currentPath === '/register' && <RegisterPage onNavigate={navigate} />}
          {(currentPath === '/welcome' || currentPath === '/landing') && <LandingPage onNavigate={navigate} />}
          {currentPath === '/about' && <div className="p-6 lg:p-12"><AboutPage onNavigate={navigate} /></div>}
          {/* If unauthenticated and on protected route, show LoginPage */}
          {!isAuthenticated && !['/', '/login', '/register', '/welcome', '/landing', '/about'].includes(currentPath) && (
            <LoginPage onNavigate={navigate} />
          )}
        </main>
      )}
    </div>
  );
}
