import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Search, Filter, CheckCircle2, Circle, ChevronRight } from 'lucide-react';

const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [tag, setTag] = useState('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  const tags = ['All', 'Array', 'String', 'Hash Table', 'Dynamic Programming', 'Math', 'Sorting'];

  useEffect(() => {
    fetchProblems();
  }, [difficulty, tag]);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      let url = `http://localhost:5000/api/problems?search=${search}`;
      if (difficulty !== 'All') url += `&difficulty=${difficulty}`;
      if (tag !== 'All') url += `&tag=${tag}`;
      
      const { data } = await axios.get(url);
      setProblems(data);
    } catch (error) {
      console.error('Error fetching problems:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProblems();
  };

  return (
    <div className="flex-1 bg-slate-50 min-h-screen p-6 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-left">
            <h1 className="text-4xl font-black tracking-tighter italic text-slate-900">CHALLENGE <span className="text-primary italic">HUB</span></h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mt-1">Select your battlefield and conquer</p>
          </div>
          
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md relative group">
            <input 
              type="text" 
              placeholder="Search problems..." 
              value={search}
              onChange={handleSearchChange}
              className="w-full bg-white border border-slate-200 rounded-2xl px-12 py-4 outline-none focus:border-primary/50 transition-all font-bold placeholder:text-slate-400 text-slate-700 shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <button type="submit" className="hidden">Search</button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT SIDE - Filters */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-8">
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                  <Filter size={14} /> DIFFICULTY
                </h3>
                <div className="space-y-2">
                  {difficulties.map(d => (
                    <button 
                      key={d} 
                      onClick={() => setDifficulty(d)}
                      className={`w-full text-left px-5 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                        difficulty === d ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                 <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 font-bold">TOP TOPICS</h3>
                 <div className="flex flex-wrap gap-2">
                   {tags.map(t => (
                     <button 
                        key={t}
                        onClick={() => setTag(t)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all border ${
                          tag === t ? 'bg-secondary border-secondary text-white' : 'bg-slate-50 border-slate-100 text-slate-400 hover:border-secondary/30 hover:text-slate-600 shadow-sm'
                        }`}
                     >
                       {t}
                     </button>
                   ))}
                 </div>
              </div>
            </div>

            {/* Daily Challenge Card */}
            <div className="bg-white p-8 rounded-[2rem] border border-primary/10 bg-gradient-to-br from-white to-blue-50/30 group cursor-pointer overflow-hidden relative shadow-sm border border-slate-100">
               <div className="relative z-10">
                 <p className="text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2">Daily Challenge</p>
                 <h3 className="text-xl font-black text-slate-900 italic group-hover:translate-x-1 transition-transform">Longest Palindrome ⚔️</h3>
                 <button className="mt-4 text-[10px] font-black flex items-center gap-1 uppercase tracking-widest text-slate-400 group-hover:text-primary transition-colors">START NOW <ChevronRight size={12} /></button>
               </div>
               <div className="absolute -right-4 -bottom-4 text-slate-100 font-black text-7xl italic select-none">DAILY</div>
            </div>
          </div>

          {/* CENTER - Problems List */}
          <div className="lg:col-span-9">
             <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Status</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Title</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Difficulty</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Tags</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Acceptance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="5" className="p-20 text-center font-black italic text-slate-300 animate-pulse tracking-widest uppercase">Initializing Battlefield...</td>
                      </tr>
                    ) : problems.map((problem) => (
                      <tr key={problem._id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors group">
                        <td className="px-8 py-6">
                           <Circle className="text-slate-200 group-hover:text-primary/30 transition-colors" size={18} />
                        </td>
                        <td className="px-8 py-6">
                           <Link to={`/problems/${problem._id}`} className="text-slate-700 font-black hover:text-primary transition-colors block uppercase tracking-tight text-sm">
                             {problem.title}
                           </Link>
                        </td>
                        <td className="px-8 py-6">
                           <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                             problem.difficulty === 'Easy' ? 'text-emerald-500 border-emerald-100 bg-emerald-50' :
                             problem.difficulty === 'Medium' ? 'text-amber-500 border-amber-100 bg-amber-50' :
                             'text-rose-500 border-rose-100 bg-rose-50'
                           }`}>
                             {problem.difficulty}
                           </span>
                        </td>
                        <td className="px-8 py-6">
                           <div className="flex gap-1">
                             {problem.tags?.slice(0, 2).map(tag => (
                               <span key={tag} className="text-[10px] text-slate-400 font-bold px-2 py-0.5 rounded border border-slate-100 bg-slate-50">{tag}</span>
                             ))}
                           </div>
                        </td>
                        <td className="px-8 py-6 text-sm font-black text-slate-400 font-mono">
                           {problem.acceptanceRate || '85.2'}%
                        </td>
                      </tr>
                    ))}
                    {!loading && problems.length === 0 && (
                      <tr>
                        <td colSpan="5" className="p-20 text-center font-black italic text-slate-300 tracking-widest uppercase">No battle found for this search. 🛡️</td>
                      </tr>
                    )}
                  </tbody>
                </table>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Problems;
