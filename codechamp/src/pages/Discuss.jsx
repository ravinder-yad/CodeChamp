import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Discuss = () => {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filter, setFilter] = useState('All');
  const { userInfo, isLoggedIn } = useAuth();

  // Create Post State
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'General',
    tags: ''
  });

  const categories = ['All', 'General', 'Doubt', 'Solution', 'Feedback'];

  useEffect(() => {
    fetchDiscussions();
  }, [filter]);

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const categoryParam = filter !== 'All' ? `category=${filter}` : '';
      const { data } = await axios.get(`http://localhost:5000/api/discussions?${categoryParam}`);
      setDiscussions(data);
    } catch (error) {
      console.error('Error fetching discussions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const token = userInfo?.token || JSON.parse(localStorage.getItem('userInfo'))?.token;
      await axios.post('http://localhost:5000/api/discussions', {
        ...newPost,
        tags: newPost.tags.split(',').map(tag => tag.trim()).filter(t => t !== '')
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowCreateModal(false);
      setNewPost({ title: '', content: '', category: 'General', tags: '' });
      fetchDiscussions();
    } catch (error) {
      alert('Failed to post. Check if you are logged in.');
    }
  };

  return (
    <div className="flex-1 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT PANE - Filters */}
        <div className="hidden lg:block lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6">FEEDS</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all text-sm uppercase tracking-widest ${
                    filter === cat ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER PANE - Feed */}
        <div className="lg:col-span-7 space-y-6">
          {/* Create Post Trigger */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-black text-white shadow-sm">
              {userInfo?.name?.charAt(0) || '?'}
            </div>
            <button 
              onClick={() => isLoggedIn ? setShowCreateModal(true) : alert('Login to post')}
              className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-6 py-3 text-left text-slate-400 font-bold hover:bg-slate-100 transition-all uppercase text-xs tracking-widest"
            >
              What's your coding doubt? 🧠
            </button>
          </div>

          {loading ? (
            <div className="p-20 text-center text-slate-300 font-black italic animate-pulse uppercase tracking-[0.3em]">Gathering Discussions...</div>
          ) : (
            <div className="space-y-6">
              {discussions.map(post => (
                <div key={post._id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-primary/20 transition-all text-left animate-fade-in shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center font-black text-xs text-slate-600 shadow-sm">
                        {post.user?.name?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <h4 className="font-black text-slate-900 uppercase text-sm tracking-tight">{post.user?.name || 'Warrior'}</h4>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{new Date(post.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      post.category === 'Doubt' ? 'bg-rose-50 text-rose-500 border-rose-100' :
                      post.category === 'Solution' ? 'bg-emerald-50 text-emerald-500 border-emerald-100' :
                      'bg-blue-50 text-primary border-blue-100'
                    }`}>
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black mb-3 tracking-tight text-slate-900 group-hover:text-primary transition-colors italic uppercase leading-tight">{post.title}</h3>
                  <p className="text-slate-600 font-bold mb-6 line-clamp-3 leading-relaxed text-sm">{post.content}</p>
                  
                  <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-2 group cursor-pointer">
                       <button className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all shadow-sm">
                         ▲
                       </button>
                       <span className="text-xs font-black text-slate-400 group-hover:text-primary">{post.upvotes?.length || 0}</span>
                    </div>
                    <div className="flex items-center gap-2 group cursor-pointer">
                       <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-secondary/10 group-hover:text-secondary group-hover:border-secondary/20 transition-all shadow-sm">
                         💬
                       </div>
                       <span className="text-xs font-black text-slate-400 group-hover:text-secondary uppercase tracking-widest">Comments</span>
                    </div>
                  </div>
                </div>
              ))}
              {discussions.length === 0 && (
                <div className="p-20 text-center text-slate-300 font-black italic uppercase tracking-widest text-xs">The feed is silent. Start a debate! ⚔️</div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT PANE - Trending */}
        <div className="hidden lg:block lg:col-span-3 space-y-8">
           <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-primary mb-6">Trending Topics 🔥</h3>
              <div className="space-y-4">
                {['Arrays', 'Dynamic Programming', 'React Hooks', 'System Design'].map(topic => (
                  <div key={topic} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-all cursor-pointer shadow-sm">
                     <p className="font-black text-xs text-slate-700 uppercase tracking-tight">#{topic}</p>
                     <p className="text-[10px] text-slate-400 font-black tracking-widest mt-1 uppercase">12 Discussions</p>
                  </div>
                ))}
              </div>
           </div>
        </div>

      </div>

      {/* CREATE POST MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md animate-fade-in">
           <div className="bg-white w-full max-w-2xl rounded-[3rem] border border-slate-100 p-10 animate-scale-in shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-secondary to-primary animate-gradient-x"></div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-black italic text-slate-900">POST YOUR <span className="text-primary tracking-tighter">WISDOM</span></h2>
                <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-rose-500 transition-colors text-2xl">✕</button>
              </div>
              <form onSubmit={handleCreatePost} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Thread Title</label>
                  <input 
                    type="text" 
                    required
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    placeholder="e.g. Help with Binary Search complexity?" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Category</label>
                    <select 
                      value={newPost.category}
                      onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all font-black text-[11px] uppercase tracking-widest pr-10 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%3E%3C%2Fpath%3E%3C%2Fsvg%3E')] bg-[length:1em] bg-[position:right_1.5em_center] bg-no-repeat text-slate-600 shadow-sm"
                    >
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c} className="bg-white">{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Tags</label>
                    <input 
                      type="text" 
                      value={newPost.tags}
                      onChange={(e) => setNewPost({...newPost, tags: e.target.value})}
                      placeholder="arrays, dp, graph" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all font-black text-slate-700 placeholder:text-slate-300 shadow-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Content Description</label>
                  <textarea 
                    required
                    rows="5"
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    placeholder="Describe your doubt or share your logic here..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-[2rem] px-6 py-6 outline-none focus:border-primary/50 transition-all font-bold text-slate-600 resize-none text-sm shadow-sm"
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white font-black py-5 rounded-[2rem] hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 text-lg uppercase tracking-widest border border-blue-400/20 flex items-center justify-center gap-3 active:scale-95">
                  PUBLISH TO ARENA 🚀
                </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default Discuss;
