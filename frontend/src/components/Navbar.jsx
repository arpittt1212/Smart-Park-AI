import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CudaBadge from './CudaBadge';
import { 
  Car, 
  Menu, 
  X, 
  User as UserIcon, 
  LogOut, 
  Shield, 
  LayoutDashboard, 
  Sparkles, 
  History,
  Grid,
  ChevronDown
} from 'lucide-react';

export default function Navbar({ currentPath, onNavigate }) {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'info');
    onNavigate('/');
    setDropdownOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-darkBg/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => onNavigate('/')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brandPrimary to-brandAccent flex items-center justify-center shadow-glow-teal group-hover:scale-105 transition-transform">
              <Car className="w-6 h-6 text-slate-950 font-black" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white">SmartPark</span>
                <span className="text-xs px-1.5 py-0.5 rounded font-bold bg-brandPrimary text-slate-950">AI</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">Space Management & Vision</p>
            </div>
          </div>

          {/* Center Hardware / Quick stats */}
          <div className="hidden md:flex items-center gap-4">
            <CudaBadge />
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <button
                  onClick={() => onNavigate('/about')}
                  className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-cardBg transition-colors"
                >
                  About & Viva
                </button>
                <button
                  onClick={() => onNavigate('/login')}
                  className="text-sm font-semibold text-slate-200 hover:text-white px-4 py-2 rounded-lg hover:bg-cardBg border border-slate-700 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onNavigate('/register')}
                  className="text-sm font-semibold bg-brandPrimary hover:bg-brandAccent text-slate-950 px-4 py-2 rounded-lg shadow-glow-teal hover:shadow-lg transition-all"
                >
                  Get Started
                </button>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cardBg border border-slate-700 hover:border-slate-600 transition-all text-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-brandAccent flex items-center justify-center font-bold text-xs border border-teal-500/30">
                    {user?.full_name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-slate-200 font-medium max-w-[120px] truncate">{user?.full_name}</span>
                  {isAdmin && (
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 py-0.2 rounded font-semibold uppercase">
                      Admin
                    </span>
                  )}
                  <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-800 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-800">
                      <p className="text-xs text-slate-400">Signed in as</p>
                      <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
                    </div>

                    <button
                      onClick={() => { onNavigate('/dashboard'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-cardBg hover:text-white transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-brandAccent" />
                      Dashboard
                    </button>

                    <button
                      onClick={() => { onNavigate('/parking'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-cardBg hover:text-white transition-colors"
                    >
                      <Grid className="w-4 h-4 text-blue-400" />
                      Parking Slots
                    </button>

                    <button
                      onClick={() => { onNavigate('/ai-analysis'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-cardBg hover:text-white transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-purple-400" />
                      AI Space Analysis
                    </button>

                    <button
                      onClick={() => { onNavigate('/bookings'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-cardBg hover:text-white transition-colors"
                    >
                      <History className="w-4 h-4 text-teal-400" />
                      My Bookings & History
                    </button>

                    {isAdmin && (
                      <button
                        onClick={() => { onNavigate('/admin'); setDropdownOpen(false); }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-amber-300 hover:bg-cardBg transition-colors"
                      >
                        <Shield className="w-4 h-4 text-amber-400" />
                        Admin Console
                      </button>
                    )}

                    <button
                      onClick={() => { onNavigate('/profile'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-slate-300 hover:bg-cardBg hover:text-white transition-colors"
                    >
                      <UserIcon className="w-4 h-4 text-slate-400" />
                      Account Profile
                    </button>

                    <div className="border-t border-slate-800 mt-1 pt-1">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-400 hover:bg-red-950/40 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <CudaBadge />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-cardBg border border-slate-700 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cardBg border-b border-slate-800 px-4 pt-2 pb-6 space-y-3">
          {isAuthenticated ? (
            <>
              <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 mb-2">
                <p className="text-xs text-slate-400">Signed in as</p>
                <p className="text-sm font-semibold text-white">{user?.full_name} ({user?.email})</p>
              </div>
              <button
                onClick={() => { onNavigate('/dashboard'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                Dashboard
              </button>
              <button
                onClick={() => { onNavigate('/parking'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                Parking Slots
              </button>
              <button
                onClick={() => { onNavigate('/bookings'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                My Bookings & History
              </button>
              <button
                onClick={() => { onNavigate('/ai-analysis'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                AI Parking Analysis
              </button>
              <button
                onClick={() => { onNavigate('/analytics'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                Analytics & Reports
              </button>
              <button
                onClick={() => { onNavigate('/performance'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                AI & CUDA Performance
              </button>
              <button
                onClick={() => { onNavigate('/about'); setMobileMenuOpen(false); }}
                className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800"
              >
                About & Viva Q&A
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-red-950/30"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="space-y-2 pt-2">
              <button
                onClick={() => { onNavigate('/login'); setMobileMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg border border-slate-700 text-center font-medium text-slate-200"
              >
                Sign In
              </button>
              <button
                onClick={() => { onNavigate('/register'); setMobileMenuOpen(false); }}
                className="w-full py-2.5 rounded-lg bg-brandPrimary text-slate-950 text-center font-semibold"
              >
                Create Account
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
