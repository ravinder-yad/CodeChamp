import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { userInfo } = useAuth();

  if (!userInfo) return <div className="p-20 text-center text-gray-500">Please login to view profile.</div>;

  return (
    <div className="flex-1 p-6 lg:p-12 animate-fade-in bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="bg-white p-10 rounded-[3rem] flex flex-col md:flex-row items-center gap-10 border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
          <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-5xl font-black text-white shadow-2xl relative z-10">
            {userInfo.name?.charAt(0).toUpperCase()}
          </div>
          <div className="text-center md:text-left flex-1 relative z-10">
            <h1 className="text-4xl font-black tracking-tighter mb-2 text-slate-900 uppercase italic">{userInfo.name}</h1>
            <p className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em] mb-4">{userInfo.email}</p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <span className="bg-blue-50 text-primary px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-blue-100 shadow-sm">Warrior</span>
              <span className="bg-slate-50 text-slate-400 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100 shadow-sm">Level 1</span>
            </div>
          </div>
          <button className="bg-slate-50 hover:bg-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all border border-slate-100 shadow-sm active:scale-95">
            Edit Profile
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Problems Solved', value: '12', color: 'text-primary' },
            { label: 'Global Rank', value: '#1,240', color: 'text-secondary' },
            { label: 'Experience Point', value: '450', color: 'text-slate-900' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center shadow-sm hover:shadow-md transition-shadow">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">{stat.label}</p>
              <p className={`text-4xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Bio Section */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 italic">About Warrior</h2>
          </div>
          <p className="text-slate-500 leading-relaxed font-bold text-sm uppercase tracking-tight">
            No bio yet. Tell the arena about your coding journey!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
