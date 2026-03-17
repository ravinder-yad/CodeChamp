import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userInfo } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/users/leaderboard/all', {
          headers: {
            Authorization: `Bearer ${userInfo?.token || JSON.parse(localStorage.getItem('userInfo'))?.token}`
          }
        });
        setUsers(data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [userInfo]);

  if (loading) return <div className="p-20 text-center text-gray-500 animate-pulse font-bold tracking-widest uppercase">Fetching Rankings...</div>;

  return (
    <div className="flex-1 p-6 lg:p-12 animate-fade-in bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter text-slate-900 uppercase">
            GLOBAL <span className="text-primary italic">LEADERBOARD</span>
          </h1>
          <p className="text-slate-400 font-bold text-lg uppercase tracking-[0.3em]">The Arena Champions</p>
        </div>

        {/* Top 3 Podium (Visual) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end pb-10">
          {users.slice(0, 3).map((user, index) => {
            const positions = [
              { pos: '2nd', color: 'order-1 md:order-1 pt-12' },
              { pos: '1st', color: 'order-first md:order-2 pt-0' },
              { pos: '3rd', color: 'order-3 md:order-3 pt-20' },
            ];
            // Sort podium visually: 2, 1, 3
            return (
              <div key={user._id} className={`flex flex-col items-center gap-4 ${positions[index === 0 ? 1 : index === 1 ? 0 : 2].color}`}>
                <div className={`relative w-24 h-24 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-2xl transition-transform hover:scale-110 ${index === 0 ? 'bg-primary scale-125 border-4 border-blue-100' : index === 1 ? 'bg-slate-300' : 'bg-orange-300'}`}>
                   {user.name?.charAt(0).toUpperCase()}
                   <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl">
                     {index === 0 ? '👑' : index === 1 ? '🥈' : '🥉'}
                   </div>
                </div>
                <div className="text-center">
                   <p className="text-xl font-black text-slate-800 uppercase tracking-tight">{user.name}</p>
                   <p className="text-primary font-black tracking-widest uppercase text-xs">{user.xp} XP</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full List Table */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                <th className="px-8 py-6">Rank</th>
                <th className="px-8 py-6">Warrior</th>
                <th className="px-8 py-6 text-right">Level</th>
                <th className="px-8 py-6 text-right">Streak</th>
                <th className="px-8 py-6 text-right text-primary">Experience</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-bold">
              {users.map((user, index) => (
                <tr 
                  key={user._id} 
                  className={`hover:bg-slate-50/50 transition-colors group ${user._id === userInfo?._id ? 'bg-blue-50/30' : ''}`}
                >
                  <td className="px-8 py-6">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs shadow-sm ${
                      index === 0 ? 'bg-primary text-white' : 
                      index === 1 ? 'bg-slate-200 text-slate-600' : 
                      index === 2 ? 'bg-orange-100 text-orange-600' : 
                      'bg-slate-50 text-slate-400 border border-slate-100'
                    }`}>
                      {index + 1}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center font-black text-xs text-slate-600 shadow-sm">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-slate-900 font-black uppercase text-sm tracking-tight">{user.name}</p>
                        {user._id === userInfo?._id && <span className="text-[10px] font-black uppercase tracking-widest text-primary">You</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right text-slate-400 font-black italic text-xs">Lv {user.level || 1}</td>
                  <td className="px-8 py-6 text-right text-orange-500 font-black text-xs uppercase tracking-widest">🔥 {user.streak || 0} Days</td>
                  <td className="px-8 py-6 text-right text-primary font-black tracking-widest text-sm">{user.xp} XP</td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <div className="p-20 text-center text-slate-300 font-black italic uppercase tracking-widest text-xs">The Arena is currently empty...</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
