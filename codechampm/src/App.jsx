import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Problems from './pages/Problems';
import Leaderboard from './pages/Leaderboard';
import Discuss from './pages/Discuss';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import ProblemDetail from './pages/ProblemDetail';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-primary/20 selection:text-primary">
          <Navbar />
          <main className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/problems" element={<Problems />} />
              <Route path="/problems/:id" element={<ProblemDetail />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/discuss" element={<Discuss />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<div className="flex-1 flex items-center justify-center text-slate-300 text-xl font-black italic uppercase tracking-[0.3em]">404 - Arena Not Found</div>} />
            </Routes>
          </main>
        
        {/* Simple Footer */}
        <footer className="p-10 border-t border-slate-100 text-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] bg-white">
          &copy; {new Date().getFullYear()} CodeChamp Arena. All rights reserved.
        </footer>
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
