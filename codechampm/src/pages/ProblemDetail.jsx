import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import axios from 'axios';
import { Play, Send, ChevronLeft, Terminal, BookOpen, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProblemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userInfo, isLoggedIn } = useAuth();
  
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('// Write your code here...');
  const [activeTab, setActiveTab] = useState('description');
  const [executing, setExecuting] = useState(false);
  const [result, setResult] = useState(null);

  const languages = [
    {
      id: 'javascript', name: '⚡ JavaScript', monacoLang: 'javascript',
      default: `// ⚡ JavaScript - CodeChamp Judge
// Your function MUST be named 'solve'
// It receives the input and returns the answer

function solve(input) {
  // Example: return input.toUpperCase();
  return input;
}
`
    },
    {
      id: 'python', name: '🐍 Python', monacoLang: 'python',
      default: `# 🐍 Python - CodeChamp Judge
# Your function MUST be named 'solve'
# It receives the input and returns the answer

def solve(input_val):
    # Example: return input_val.upper()
    return input_val
`
    },
    {
      id: 'cpp', name: '⚙️ C++', monacoLang: 'cpp',
      default: `// ⚙️ C++ - CodeChamp Judge
// Reads from stdin, writes to stdout

#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    // Your logic here
    cout << s << endl;
    return 0;
}
`
    },
    {
      id: 'java', name: '☕ Java', monacoLang: 'java',
      default: `// ☕ Java - CodeChamp Judge
// Class MUST be named Main

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();
        // Your logic here
        System.out.println(s);
    }
}
`
    }
  ];

  useEffect(() => {
    fetchProblem();
  }, [id]);

  const fetchProblem = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`http://localhost:5000/api/problems/${id}`);
      setProblem(data);
      // Set initial code based on language
      const lang = languages.find(l => l.id === language);
      setCode(lang?.default || '');
    } catch (error) {
      console.error('Error fetching problem:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    const lang = languages.find(l => l.id === newLang);
    setCode(lang?.default || '');
  };

  const handleRun = async () => {
    setExecuting(true);
    setResult(null);
    try {
      // For Run, we still use the submission endpoint but labeled as 'Run' in some UI sense
      // Or just simulate passing public test cases
      const token = userInfo?.token || JSON.parse(localStorage.getItem('userInfo'))?.token;
      
      const { data } = await axios.post('http://localhost:5000/api/submissions', {
        problemId: id,
        language,
        code
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setResult({
        status: data.status,
        runtime: `${data.runtime}ms`,
        memory: `${data.memory} MB`,
        output: data.status === 'Accepted' ? 'Public Test Cases Passed!' : 'Wrong Answer on Public Test Cases.'
      });
      setExecuting(false);
    } catch (error) {
       setResult({ status: 'Error', output: error.response?.data?.message || 'Run failed. Are you logged in?' });
       setExecuting(false);
    }
  };

  const handleSubmit = async () => {
    if (!isLoggedIn) {
      alert('Must be logged in to submit code!');
      return;
    }
    setExecuting(true);
    setResult(null);
    try {
      const token = userInfo?.token || JSON.parse(localStorage.getItem('userInfo'))?.token;
      
      const { data } = await axios.post('http://localhost:5000/api/submissions', {
        problemId: id,
        language,
        code
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setResult({
        status: data.status,
        runtime: `${data.runtime}ms`,
        memory: `${data.memory} MB`,
        output: data.status === 'Accepted' ? 'Victory! Battlefield Conquered! ⚔️🔥' : 'Defeat! Re-strategize and try again. 🛡️'
      });
      setExecuting(false);
    } catch (error) {
      setResult({ status: 'Error', output: error.response?.data?.message || 'Submission failed. Try again.' });
      setExecuting(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-black italic text-slate-300 animate-pulse uppercase tracking-[0.5em] bg-slate-50 min-h-screen">Loading Challenge...</div>;
  if (!problem) return <div className="p-20 text-center text-rose-500 bg-slate-50 min-h-screen font-black uppercase tracking-widest">Challenge not found ❌</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] bg-slate-50 overflow-hidden text-slate-900">
      
      {/* TOOLBAR */}
      <div className="h-14 border-b border-slate-200 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md">
         <div className="flex items-center gap-4">
            <button onClick={() => navigate('/problems')} className="p-2 hover:bg-slate-100 rounded-lg transition-all text-slate-400 hover:text-slate-900">
              <ChevronLeft size={20} />
            </button>
            <h2 className="font-black italic text-sm text-slate-700 uppercase tracking-widest">{problem.title}</h2>
            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
              problem.difficulty === 'Easy' ? 'text-emerald-500 border-emerald-100 bg-emerald-50' :
              problem.difficulty === 'Medium' ? 'text-amber-500 border-amber-100 bg-amber-50' :
              'text-rose-500 border-rose-100 bg-rose-50'
            }`}>
              {problem.difficulty}
            </span>
         </div>
         <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={language}
                onChange={handleLanguageChange}
                className="bg-slate-900 border border-slate-700 rounded-lg pl-3 pr-8 py-1.5 text-xs font-black outline-none focus:border-primary/50 text-white appearance-none cursor-pointer"
              >
                {languages.map(l => <option key={l.id} value={l.id} className="bg-slate-900">{l.name}</option>)}
              </select>
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">▼</span>
            </div>
            <button 
              onClick={handleRun}
              disabled={executing}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black px-4 py-1.5 rounded-lg text-xs transition-all disabled:opacity-50"
            >
              <Play size={14} className="text-primary fill-primary" /> RUN
            </button>
            <button 
              onClick={handleSubmit}
              disabled={executing}
              className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white font-black px-6 py-1.5 rounded-lg text-xs transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 uppercase tracking-widest"
            >
              <Send size={14} className="fill-white" /> SUBMIT
            </button>
            <button 
              onClick={async () => {
                try {
                  const { data } = await axios.get(`http://localhost:5000/api/problems/${id}/next`);
                  if (data.nextId) {
                    navigate(`/problems/${data.nextId}`);
                    setResult(null);
                  } else {
                    alert('You reached the final challenge! 🏆');
                  }
                } catch (err) {
                  console.error('Error fetching next problem:', err);
                }
              }}
              className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-black px-4 py-1.5 rounded-lg text-xs transition-all group shadow-sm"
            >
              NEXT <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT - DESCRIPTION */}
        <div className="w-1/2 border-r border-slate-200 overflow-y-auto custom-scrollbar bg-white">
           <div className="p-8 space-y-8">
             <div className="flex gap-4">
               <button onClick={() => setActiveTab('description')} className={`pb-2 px-1 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'description' ? 'border-primary text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>Description</button>
               <button onClick={() => setActiveTab('submissions')} className={`pb-2 px-1 text-xs font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'submissions' ? 'border-primary text-slate-900' : 'border-transparent text-slate-400 hover:text-slate-600'}`}>Submissions</button>
             </div>

             {activeTab === 'description' && (
               <div className="animate-fade-in space-y-10">
                 <div className="space-y-4">
                    <h1 className="text-3xl font-black tracking-tight leading-tight text-slate-900 uppercase italic">
                       {problem.title.split(' ').map((word, i) => i === 0 ? word : <span key={i} className="text-primary ml-1">{word}</span>)}
                    </h1>
                    <div className="flex flex-wrap gap-2">
                       {problem.tags?.map(t => <span key={t} className="px-2 py-0.5 rounded bg-slate-50 border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">{t}</span>)}
                    </div>
                 </div>

                 <div className="max-w-none font-bold text-slate-600 leading-relaxed text-sm">
                    {problem.description.split('\n').map((line, i) => <p key={i} className="mb-4">{line}</p>)}
                 </div>

                 <div className="space-y-6">
                   <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase tracking-widest"><BookOpen size={16} /> Examples</h3>
                   {problem.examples?.map((ex, i) => (
                     <div key={i} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-3">
                        <p className="text-xs font-black text-primary uppercase tracking-widest">Example {i+1}</p>
                        <div className="space-y-2 font-mono text-xs">
                          <p><span className="text-slate-400 font-bold">Input:</span> <span className="text-slate-700">{ex.input}</span></p>
                          <p><span className="text-slate-400 font-bold">Output:</span> <span className="text-slate-700">{ex.output}</span></p>
                          {ex.explanation && <p className="mt-4 text-slate-500 italic font-sans">{ex.explanation}</p>}
                        </div>
                     </div>
                   ))}
                 </div>

                 {problem.constraints && (
                   <div className="space-y-4">
                     <h3 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase tracking-widest"><AlertTriangle size={16} /> Constraints</h3>
                     <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 font-mono text-xs text-slate-500 leading-relaxed">
                        {problem.constraints}
                     </div>
                   </div>
                 )}
               </div>
             )}
           </div>
        </div>

        {/* RIGHT - EDITOR & CONSOLE */}
        <div className="w-1/2 flex flex-col overflow-hidden bg-white">
           <div className="flex-1 overflow-hidden relative">
             <Editor
               height="100%"
               language={languages.find(l => l.id === language)?.monacoLang || language}
               theme="vs-dark"
               value={code}
               onChange={(val) => setCode(val)}
               options={{
                 fontSize: 14,
                 fontFamily: 'JetBrains Mono, Menlo, Courier New, monospace',
                 minimap: { enabled: false },
                 scrollBeyondLastLine: false,
                 automaticLayout: true,
                 padding: { top: 20 },
                 cursorSmoothCaretAnimation: true,
                 smoothScrolling: true,
                 lineNumbersMinChars: 3,
                 glyphMargin: false,
                 folding: false
               }}
             />
           </div>

           {/* CONSOLE */}
           <div className="h-1/3 border-t border-slate-200 flex flex-col bg-slate-50">
              <div className="h-10 border-b border-slate-200 flex items-center px-6 bg-white/50">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2"><Terminal size={12} /> Execution Result</span>
              </div>
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
                  {executing ? (
                     <div className="flex flex-col items-center justify-center h-full gap-4">
                        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">⚡ Running Your Code...</p>
                     </div>
                  ) : result ? (() => {
                     const statusConfig = {
                       'Accepted':             { color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-200', icon: '✅' },
                       'Wrong Answer':         { color: 'text-rose-500',    bg: 'bg-rose-50',    border: 'border-rose-200',    icon: '❌' },
                       'Time Limit Exceeded':  { color: 'text-amber-500',   bg: 'bg-amber-50',   border: 'border-amber-200',   icon: '⏱️' },
                       'Runtime Error':        { color: 'text-orange-500',  bg: 'bg-orange-50',  border: 'border-orange-200',  icon: '💥' },
                       'Compile Error':        { color: 'text-purple-500',  bg: 'bg-purple-50',  border: 'border-purple-200',  icon: '⚙️' },
                       'Error':                { color: 'text-slate-500',   bg: 'bg-slate-50',   border: 'border-slate-200',   icon: '⚠️' },
                     };
                     const s = statusConfig[result.status] || statusConfig['Error'];
                     return (
                       <div className="space-y-4 animate-fade-in">
                          <div className={`flex items-center justify-between rounded-xl p-4 border ${s.bg} ${s.border}`}>
                             <div className="flex items-center gap-3">
                               <span className="text-xl">{s.icon}</span>
                               <h4 className={`text-xl font-black italic ${s.color}`}>{result.status}</h4>
                             </div>
                             <div className="flex gap-6 text-[10px] font-black uppercase text-slate-400">
                               {result.runtime && <span>Runtime: <span className="text-slate-700">{result.runtime}</span></span>}
                               {result.memory && <span>Memory: <span className="text-slate-700">{result.memory}</span></span>}
                             </div>
                          </div>
                          {result.output && (
                            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap shadow-inner">
                              {result.output}
                            </div>
                          )}
                          {result.actual !== undefined && (
                            <div className="space-y-2">
                              <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 font-mono text-xs">
                                <span className="text-rose-400 font-bold">Your Output: </span>
                                <span className="text-rose-700">{result.actual}</span>
                              </div>
                              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 font-mono text-xs">
                                <span className="text-emerald-400 font-bold">Expected: </span>
                                <span className="text-emerald-700">{result.expected}</span>
                              </div>
                            </div>
                          )}
                       </div>
                     );
                  })() : (
                     <div className="flex flex-col items-center justify-center h-full text-slate-300 italic font-black text-xs uppercase tracking-widest">
                        ⚔️ Battle hasn't started yet. Run or Submit.
                     </div>
                  )}
               </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ProblemDetail;
