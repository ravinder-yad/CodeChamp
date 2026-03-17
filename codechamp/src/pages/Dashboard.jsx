import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Dashboard = () => {
  const { userInfo } = useAuth();
  const [stats, setStats] = useState({
    name: '',
    xp: 0,
    level: 1,
    streak: 0,
    problemsSolved: 0,
    rank: '...'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = userInfo?.token || JSON.parse(localStorage.getItem('userInfo'))?.token;
        const userId = userInfo?._id || JSON.parse(localStorage.getItem('userInfo'))?._id;

        if (!userId) return;

        const { data } = await axios.get(`http://localhost:5000/api/users/stats/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setStats({
          ...data,
          rank: '#1,240' // Rank calculation would be a separate aggregation
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [userInfo]);

  if (!userInfo) return <div className="p-20 text-center text-gray-500">Please login to access dashboard.</div>;

  if (loading) return <div className="p-20 text-center text-gray-500 animate-pulse font-bold tracking-widest uppercase">Charging Arena...</div>;

  return (
    <div className="flex-1 p-6 lg:p-12 animate-fade-in bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tighter mb-2 text-slate-900 uppercase italic">
              ARENA HOME, <span className="text-primary italic">{stats.name || userInfo.name}</span>!
            </h1>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-widest pl-1">Your journey to becoming a CodeChamp continues.</p>
          </div>
          <Link to="/problems" className="bg-primary text-white font-black px-10 py-5 rounded-3xl hover:bg-blue-600 transition-all hover:scale-105 shadow-xl shadow-blue-500/20 text-lg uppercase tracking-widest border border-blue-400/20">
            SOLVE PROBLEMS ⚔️
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Current Level', value: stats.level, sub: 'Lv', color: 'text-slate-900', bg: 'blue' },
            { label: 'Experience Point', value: stats.xp, sub: 'XP', color: 'text-primary', bg: 'indigo' },
            { label: 'Global Rank', value: stats.rank, sub: '#', color: 'text-secondary', bg: 'purple' },
            { label: 'Daily Streak', value: stats.streak, sub: 'Days', color: 'text-orange-500', bg: 'orange' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 relative overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-500">
              <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-${stat.bg}-50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4 relative z-10">{stat.label}</p>
              <div className="flex items-baseline gap-1 relative z-10">
                <span className="text-slate-300 text-xs font-black uppercase">{stat.sub}</span>
                <span className={`text-5xl font-black tracking-tighter ${stat.color} italic`}>{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity Table (Placeholder) */}
        <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm">
          <div className="px-10 py-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
            <h2 className="text-sm font-black italic uppercase tracking-widest text-slate-400">Recent Submissions</h2>
            <Link to="/profile" className="text-primary text-[10px] font-black uppercase tracking-widest hover:text-blue-600 transition-colors">View All Submissions</Link>
          </div>
          <div className="p-12">
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-100 shadow-inner group transition-transform hover:rotate-12 cursor-pointer">
                 <svg className="w-10 h-10 text-slate-200 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
              </div>
              <p className="text-slate-300 font-black mb-1 italic uppercase tracking-widest text-sm">Silent in the Arena...</p>
              <p className="text-slate-200 font-black uppercase text-[10px] tracking-widest">Start solving to see your battle history here.</p>
              <Link to="/problems" className="inline-block mt-8 text-primary font-black uppercase text-xs tracking-[0.2em] border-b-2 border-primary hover:text-slate-400 hover:border-slate-100 transition-all pb-1">PICK A PROBLEM 🚀</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
