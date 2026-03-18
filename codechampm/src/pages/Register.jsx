import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      console.log('Registration successful:', data);
      alert('Account Created! Please Login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
      console.error('Register error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex min-h-[90vh] bg-slate-50">
      {/* Left Pane - Branding (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-white flex-col items-center justify-center p-12 border-r border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-transparent to-blue-50/30"></div>
        <div className="max-w-md animate-fade-in text-left relative z-10">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/20">
            <span className="text-white text-4xl font-black italic">C</span>
          </div>
          <h1 className="text-6xl font-black mb-4 tracking-tighter text-slate-900 uppercase">
            JOIN THE<br /><span className="text-secondary italic">CHAMPS</span>
          </h1>
          <p className="text-2xl font-black text-slate-400 leading-tight border-l-4 border-l-secondary pl-6 py-2 uppercase italic">
            Build your rank.<br />Earn your badges.<br />Rule the Global Top. 👑
          </p>
          <div className="mt-12 flex gap-4 text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
            <span>Free Forever</span>
            <span>•</span>
            <span>No Ads</span>
          </div>
        </div>
        <div className="absolute -bottom-20 -left-20 text-slate-50 font-black text-[15rem] italic rotate-[-15deg] select-none pointer-events-none">CHAMP</div>
      </div>

      {/* Right Pane - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 animate-fade-in">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
             <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <span className="text-white font-black italic">C</span>
             </div>
             <span className="text-xl font-black tracking-tighter text-slate-900">CODECHAMP</span>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-secondary to-primary"></div>
            <h2 className="text-3xl font-black mb-2 tracking-tight text-slate-900 italic uppercase">Create Profile</h2>
            <p className="text-slate-400 mb-8 font-bold uppercase text-[10px] tracking-widest">Join 1000+ coders in the arena today.</p>

            {error && (
              <div className="bg-rose-50 border border-rose-100 text-rose-500 px-4 py-3 rounded-xl mb-6 text-xs font-black animate-fade-in uppercase tracking-widest flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Warrior Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-secondary/50 focus:ring-4 focus:ring-secondary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="e.g. CodeWizard"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Email Arena</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-secondary/50 focus:ring-4 focus:ring-secondary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="warrior@codechamp.com"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Secret Key (Password)</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-secondary/50 focus:ring-4 focus:ring-secondary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Confirm Secret Key</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-secondary/50 focus:ring-4 focus:ring-secondary/5 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  placeholder="••••••••"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-secondary hover:bg-indigo-600 text-white font-black py-4 rounded-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-indigo-500/20 mt-6 text-lg uppercase tracking-widest ${
                  loading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
              </button>
            </form>

            <p className="mt-8 text-center text-slate-400 font-black uppercase text-[10px] tracking-widest">
              Already have a profile?{' '}
              <Link to="/login" className="text-secondary hover:text-indigo-600 transition-colors">
                Login Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
