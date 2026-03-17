import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { login: authLogin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      // Use Context instead of manual localStorage
      authLogin(data);
      
      console.log('Login successful:', data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex min-h-[90vh] bg-slate-50">
      {/* Left Pane - Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-white flex-col items-center justify-center p-12 border-r border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-indigo-50/30"></div>
        <div className="max-w-md animate-fade-in text-left relative z-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20">
            <span className="text-white text-4xl font-black italic">C</span>
          </div>
          <h1 className="text-6xl font-black mb-4 tracking-tighter text-slate-900 uppercase">
            CODE<span className="text-primary italic">CHAMP</span>
          </h1>
          <p className="text-2xl font-black text-slate-400 leading-tight border-l-4 border-l-primary pl-6 py-2 uppercase italic">
            Code.<br />Compete.<br />Conquer. ⚔️
          </p>
          <div className="mt-12 flex gap-4 text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
            <span>Arena v1.0</span>
            <span>•</span>
            <span>Real-time Judge</span>
          </div>
        </div>
        <div className="absolute -bottom-20 -left-20 text-slate-50 font-black text-[15rem] italic rotate-[-15deg] select-none pointer-events-none">CODE</div>
      </div>

      {/* Right Pane - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 animate-fade-in">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white font-black italic">C</span>
             </div>
             <span className="text-xl font-black tracking-tighter text-slate-900">CODECHAMP</span>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
            <h2 className="text-3xl font-black mb-2 tracking-tight text-slate-900 italic uppercase">Welcome Back</h2>
            <p className="text-slate-400 mb-8 font-bold uppercase text-[10px] tracking-widest">Enter the arena to resume your glory.</p>

            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-500 px-4 py-3 rounded-xl mb-6 text-xs font-black animate-fade-in uppercase tracking-widest flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Email Arena</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="warrior@codechamp.com"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Secret Key (Password)</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest pt-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-200 bg-slate-50 accent-primary" />
                  <span className="text-slate-400 group-hover:text-slate-600 transition-colors">Remember me</span>
                </label>
                <a href="#" className="text-primary hover:text-blue-600 transition-colors">Forgot?</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-primary hover:bg-blue-600 text-white font-black py-5 rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-500/20 mt-4 text-lg uppercase tracking-widest ${
                  loading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {loading ? 'ENTERING...' : 'ENTER ARENA'}
              </button>
            </form>

            <p className="mt-8 text-center text-slate-400 font-black uppercase text-[10px] tracking-widest">
              Don't have an account?{' '}
              <Link to="/register" className="text-secondary hover:text-indigo-600 transition-colors">
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
