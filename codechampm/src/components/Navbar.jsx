import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard, Settings } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { userInfo, isLoggedIn, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Problems', path: '/problems' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'Discuss', path: '/discuss' },
    ...(isLoggedIn ? [{ name: 'Dashboard', path: '/dashboard' }] : []),
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 px-6 py-4 border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform flex items-center gap-2 text-slate-900 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:rotate-12 transition-transform">
             <span className="text-white text-xl">C</span>
          </div>
          <div className="flex">
            <span>CODE</span>
            <span className="text-primary italic">CHAMP</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-2xl border border-slate-100">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[13px] font-black uppercase tracking-wider px-6 py-2 rounded-xl transition-all ${
                location.pathname === link.path 
                  ? 'bg-white text-primary shadow-sm border border-slate-100' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Auth Section */}
        <div className="hidden md:flex items-center gap-4">
          {!isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors px-4 py-2">
                Login
              </Link>
              <Link to="/register" className="bg-primary text-white text-[11px] font-black uppercase tracking-widest px-8 py-3 rounded-xl hover:bg-blue-600 transition-all hover:scale-105 shadow-xl shadow-blue-500/20">
                Join Arena
              </Link>
            </div>
          ) : (
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 bg-slate-50 pl-2 pr-4 py-1.5 rounded-full border border-slate-100 hover:border-primary/30 transition-all shadow-sm group"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-black text-sm shadow-sm">
                  {userInfo.name?.charAt(0).toUpperCase()}
                </div>
                <div className="text-left leading-tight hidden lg:block">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Level 12</p>
                   <p className="text-xs font-black text-slate-700 uppercase">{userInfo.name}</p>
                </div>
                <ChevronDown className={`text-slate-400 group-hover:text-primary transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} size={16} />
              </button>
              
              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-[2rem] border border-slate-100 shadow-2xl p-2 animate-fade-in origin-top-right overflow-hidden">
                  <div className="px-5 py-6 bg-slate-50/50 rounded-[1.5rem] mb-2 border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Signed in as</p>
                    <p className="text-sm font-black truncate text-slate-900 uppercase tracking-tight">{userInfo.email}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <Link 
                      to="/profile" 
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:text-primary hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest"
                    >
                      <User size={18} /> Profile
                    </Link>
                    <Link 
                      to="/dashboard" 
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:text-primary hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest"
                    >
                      <LayoutDashboard size={18} /> Dashboard
                    </Link>
                    <Link 
                      to="/settings" 
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:text-primary hover:bg-slate-50 rounded-xl transition-all uppercase tracking-widest"
                    >
                      <Settings size={18} /> Settings
                    </Link>
                    <div className="h-px bg-slate-100 my-2 mx-2"></div>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black text-rose-500 hover:bg-rose-50 rounded-xl transition-all uppercase tracking-widest"
                    >
                      <LogOut size={18} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-400 hover:text-slate-900 focus:outline-none bg-slate-50 p-2 rounded-xl border border-slate-100"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[73px] bg-white border-b border-slate-100 animate-fade-in shadow-xl z-40 overflow-hidden rounded-b-[2rem]">
          <div className="p-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-6 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all ${
                   location.pathname === link.path 
                     ? 'bg-primary text-white shadow-lg shadow-blue-500/20' 
                     : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {link.name}
                <ChevronRight size={16} />
              </Link>
            ))}
            <div className="pt-6 mt-4 border-t border-slate-100 flex flex-col gap-3">
              {!isLoggedIn ? (
                <>
                  <Link 
                    to="/login"
                    className="w-full text-center py-4 text-xs font-black text-slate-500 uppercase tracking-widest"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register"
                    className="w-full text-center bg-primary text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-500/20 uppercase text-xs tracking-widest"
                    onClick={() => setIsOpen(false)}
                  >
                    Join Champ
                  </Link>
                </>
              ) : (
                <button 
                  onClick={handleLogout}
                  className="w-full py-4 text-xs font-black text-rose-500 uppercase tracking-widest border border-rose-100 rounded-2xl bg-rose-50/50"
                >
                  Logout Account
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
