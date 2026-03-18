import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Code2, 
  Trophy, 
  MessageSquare, 
  Zap, 
  ChevronRight, 
  Target, 
  Users,
  Terminal,
  ArrowRight
} from 'lucide-react';

const Home = () => {
  const [topUsers, setTopUsers] = useState([]);
  const [popularProblems, setPopularProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPreviews = async () => {
      try {
        const [usersRes, problemsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/leaderboard?limit=3'),
          axios.get('http://localhost:5000/api/problems?limit=3')
        ]);
        setTopUsers(usersRes.data.leaderboard || []);
        setPopularProblems(problemsRes.data.slice(0, 3) || []);
      } catch (error) {
        console.error('Error fetching home previews:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPreviews();
  }, []);

  return (
    <div className="flex-1 bg-white text-slate-900 selection:bg-primary selection:text-white overflow-x-hidden">
      
      {/* 🚀 HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-slate-50">
        {/* Animated Background Elements */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-black uppercase tracking-[0.3em] text-primary mb-4 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Season 1 is Live! ⚔️
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter leading-[0.9] text-slate-900">
            CODE. COMPETE. <br />
            <span className="text-gradient">CONQUER.</span> ⚔️
          </h1>
          
          <p className="text-slate-500 text-lg md:text-xl font-bold max-w-2xl mx-auto leading-relaxed uppercase tracking-wide">
            The ultimate arena for modern warriors. Sharpen your logic, 
            slay complex algorithms, and ascend the global ranks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link to="/problems?search=Longest Palindrome" className="bg-primary hover:bg-blue-600 text-white font-black py-5 px-12 rounded-3xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/20 text-lg flex items-center justify-center gap-2 group">
              START NOW <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/problems" className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-black py-5 px-12 rounded-3xl transition-all text-lg flex items-center justify-center gap-2 shadow-sm">
              EXPLORE ALL <Trophy size={20} className="text-secondary" />
            </Link>
          </div>
        </div>

        {/* Floating Code Visual */}
        <div className="mt-20 opacity-40 hidden lg:block animate-fade-in pointer-events-none">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 font-mono text-xs text-left w-[500px] shadow-2xl rotate-2">
            <div className="flex gap-1.5 mb-3">
              <div className="w-2 h-2 rounded-full bg-red-400"></div>
              <div className="w-2 h-2 rounded-full bg-amber-400"></div>
              <div className="w-2 h-2 rounded-full bg-green-400"></div>
            </div>
            <p className="text-primary">const solve = (battlefield) =&gt; &#123;</p>
            <p className="pl-4 text-slate-400">return battlefield.reduce((warrior, challenge) =&gt; &#123;</p>
            <p className="pl-8 text-secondary">return warrior.conquer(challenge);</p>
            <p className="pl-4 text-slate-400">&#125;, new CodeChampion());</p>
            <p className="text-primary">&#125;;</p>
          </div>
        </div>
      </section>

      {/* 💥 FEATURES SECTION */}
      <section className="py-24 px-6 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black italic mb-4 text-slate-900">EQUIP YOUR <span className="text-secondary">ARSENAL</span> 🧩</h2>
            <p className="text-slate-400 font-black uppercase tracking-[0.4em] text-xs">Everything you need to dominate</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Code2 />, title: "Solve Problems", desc: "100+ challenges from Easy to God-mode. Master every algorithm.", color: "text-primary bg-blue-50" },
              { icon: <Trophy />, title: "Live Ranks", desc: "Real-time leaderboard. Watch your rank soar as you solve challenges.", color: "text-secondary bg-indigo-50" },
              { icon: <MessageSquare />, title: "Discuss", desc: "Connect with the community, share solutions, and ask for wisdom.", color: "text-emerald-500 bg-emerald-50" },
              { icon: <Zap />, title: "Instant Judge", desc: "Lightning fast code execution and test-case validation.", color: "text-purple-500 bg-purple-50" }
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:border-primary/20 transition-all group hover:-translate-y-2 shadow-sm hover:shadow-xl">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${f.color} group-hover:scale-110 transition-transform`}>
                  {React.cloneElement(f.icon, { size: 28 })}
                </div>
                <h3 className="text-2xl font-black mb-4 italic uppercase text-slate-800">{f.title}</h3>
                <p className="text-slate-500 font-bold leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🧠 HOW IT WORKS */}
      <section className="py-24 px-6 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div>
                 <h2 className="text-4xl md:text-6xl font-black italic mb-6 text-slate-900">THE PATH TO <span className="text-primary">GLORY</span> ⚔️</h2>
                 <p className="text-slate-500 font-medium text-lg max-w-md leading-relaxed">The journey of a thousand commits begins with a single login.</p>
               </div>
               
               <div className="space-y-8">
                 {[
                   { step: 1, title: "Enter the Arena", desc: "Create your account and claim your unique warrior tag.", icon: <Users /> },
                   { step: 2, title: "Select Battlefield", desc: "Pick a problem that matches your skill level.", icon: <Terminal /> },
                   { step: 3, title: "Claim Victory", desc: "Submit code, earn XP, and climb the leaderboard.", icon: <Target /> }
                 ].map((s, i) => (
                   <div key={i} className="flex gap-6 group">
                      <div className="shrink-0 w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center font-black text-xl bg-white text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                        {s.step}
                      </div>
                      <div>
                        <h4 className="text-xl font-black italic uppercase mb-1 text-slate-800">{s.title}</h4>
                        <p className="text-slate-500 font-bold">{s.desc}</p>
                      </div>
                   </div>
                 ))}
               </div>
            </div>

            {/* PREVIEWS */}
            <div className="space-y-8">
               {/* Leaderboard Preview */}
               <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl animate-fade-in relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Trophy size={100} />
                  </div>
                  <div className="flex justify-between items-center mb-8 relative z-10">
                    <h3 className="text-sm font-black uppercase tracking-widest text-secondary">Top Warriors 🥇</h3>
                    <Link to="/leaderboard" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">View All</Link>
                  </div>
                  <div className="space-y-4 relative z-10">
                    {loading ? (
                      <div className="py-10 text-center text-slate-300 font-black italic uppercase tracking-widest text-xs">Summoning Leaders...</div>
                    ) : topUsers.map((user, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-4">
                           <span className={`font-black italic text-lg ${i === 0 ? 'text-primary' : i === 1 ? 'text-slate-400' : 'text-orange-400'}`}>#{i+1}</span>
                           <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center font-black text-xs uppercase text-slate-700">{user.name.charAt(0)}</div>
                           <p className="font-black text-sm uppercase tracking-tight text-slate-700">{user.name}</p>
                        </div>
                        <p className="font-black text-secondary text-sm">{user.xp} XP</p>
                      </div>
                    ))}
                  </div>
               </div>

               {/* Problems Preview */}
               <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl animate-fade-in delay-200">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-sm font-black uppercase tracking-widest text-primary">Hot Trials 🎲</h3>
                    <Link to="/problems" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors">More</Link>
                  </div>
                  <div className="space-y-4">
                     {loading ? (
                       <div className="py-10 text-center text-slate-300 font-black italic uppercase tracking-widest text-xs">Crafting Challenges...</div>
                     ) : popularProblems.map((p, i) => (
                       <Link to={`/problems/${p._id}`} key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-all group">
                          <p className="font-black text-sm truncate max-w-[150px] uppercase tracking-tight text-slate-700 group-hover:text-primary transition-colors">{p.title}</p>
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded border ${
                            p.difficulty === 'Easy' ? 'text-emerald-500 border-emerald-100 bg-emerald-50' :
                            p.difficulty === 'Medium' ? 'text-amber-500 border-amber-100 bg-amber-50' :
                            'text-rose-500 border-rose-100 bg-rose-50'
                          }`}>
                            {p.difficulty}
                          </span>
                       </Link>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⚔️ CALL TO ACTION */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-white p-12 md:p-24 rounded-[4rem] border border-slate-100 text-center relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
           <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-none text-slate-900">READY TO BECOME A <span className="text-primary italic">CHAMPION?</span></h2>
              <p className="text-slate-400 font-bold text-lg md:text-xl uppercase tracking-widest leading-relaxed">Join 1,000+ warriors today. <br />The battlefield awaits.</p>
              <div className="pt-8">
                 <Link to="/register" className="inline-flex bg-primary hover:bg-blue-600 text-white font-black py-6 px-16 rounded-[2.5rem] transition-all hover:scale-110 active:scale-95 shadow-2xl shadow-blue-500/30 text-xl tracking-[0.1em] items-center gap-3">
                   JOIN THE ARENA <ArrowRight />
                 </Link>
              </div>
           </div>
           <div className="absolute -bottom-10 -right-10 text-slate-50 font-black text-9xl italic rotate-[-15deg] select-none pointer-events-none">CODECHAMP</div>
        </div>
      </section>

      {/* 📱 FOOTER */}
      <footer className="py-20 px-6 border-t border-slate-100 bg-slate-50">
         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-left">
            <div className="col-span-2 space-y-6">
               <h2 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900">CODE<span className="text-primary">CHAMP</span></h2>
               <p className="text-slate-500 font-bold max-w-xs text-sm leading-relaxed uppercase tracking-tight">
                 The premium coding competitive platform built for the next generation of software engineers. Build projects, slay bugs, ascend ranks.
               </p>
            </div>
            <div className="space-y-4">
               <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Platform</h4>
               <ul className="space-y-2 text-sm font-bold text-slate-500">
                  <li><Link to="/problems" className="hover:text-primary transition-colors">Battlefield</Link></li>
                  <li><Link to="/leaderboard" className="hover:text-primary transition-colors">Hall of Fame</Link></li>
                  <li><Link to="/discuss" className="hover:text-primary transition-colors">Discussion</Link></li>
               </ul>
            </div>
            <div className="space-y-4">
               <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Social</h4>
               <ul className="space-y-2 text-sm font-bold text-slate-500">
                  <li className="hover:text-primary transition-colors cursor-pointer">Twitter</li>
                  <li className="hover:text-primary transition-colors cursor-pointer">Discord</li>
                  <li className="hover:text-primary transition-colors cursor-pointer">Github</li>
               </ul>
            </div>
         </div>
         <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">© 2026 CodeChamp Arena. All Rights Reserved.</p>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 italic">Built for Champions by Antigravity ⚔️</p>
         </div>
      </footer>

    </div>
  );
};

export default Home;
