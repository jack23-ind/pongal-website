
import React, { useState } from 'react';
import { useAppStore } from '../store';
import { Star, MessageSquare, User, Send, Radio } from 'lucide-react';

const FeedbackPage = () => {
  const { state, addFeedback } = useAppStore();
  const [formData, setFormData] = useState({ name: '', comment: '', rating: 5 });
  const [hoveredStar, setHoveredStar] = useState(0);

  const feedbacks = state?.feedbacks || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;

    addFeedback({
      id: Math.random().toString(36).substr(2, 9),
      userName: formData.name,
      comment: formData.comment,
      rating: formData.rating,
      timestamp: Date.now()
    });

    setFormData({ name: '', comment: '', rating: 5 });
    alert("Feedback sent! Thank you.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-16">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <div className="glass-card p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] lg:sticky lg:top-32 animate-fade bg-white">
            <h2 className="text-lg md:text-2xl font-black mb-2 italic uppercase tracking-tighter leading-none">Live Feedback</h2>
            <p className="text-gray-500 mb-8 md:mb-10 text-[10px] md:text-xs font-bold uppercase tracking-widest">Speak your mind, Jakkampatti!</p>
            
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
              <div className="space-y-2 md:space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white border border-gray-100 rounded-xl md:rounded-2xl px-12 md:px-14 py-4 md:py-5 outline-none focus:border-orange-500 transition-all font-bold text-sm md:text-base text-[#1a1a1a] shadow-sm"
                    placeholder="E.g. Naveen Kumar"
                  />
                  <User className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-orange-600" size={20} />
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Festival Rating</label>
                <div className="flex justify-between items-center bg-gray-50/50 p-4 md:p-5 rounded-[1.5rem] md:rounded-[2rem] border border-gray-100">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="transition-all transform active:scale-90"
                    >
                      <Star
                        size={32}
                        className={`${
                          (hoveredStar || formData.rating) >= star 
                          ? 'text-orange-500 fill-orange-500' 
                          : 'text-gray-200'
                        } transition-colors duration-300`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 md:space-y-3">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Your Message</label>
                <div className="relative">
                  <textarea
                    required
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full bg-white border border-gray-100 rounded-[1.5rem] md:rounded-[2rem] px-12 md:px-14 py-4 md:py-6 h-32 md:h-40 outline-none focus:border-orange-500 transition-all font-bold text-sm md:text-base text-[#1a1a1a] resize-none shadow-sm"
                    placeholder="What did you love today?"
                  />
                  <MessageSquare className="absolute left-4 md:left-5 top-5 md:top-7 text-orange-600" size={20} />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-5 md:py-6 bg-orange-600 rounded-[1.5rem] md:rounded-[2rem] font-black text-base md:text-lg text-white flex items-center justify-center gap-3 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/30 glow-btn uppercase italic tracking-tighter"
              >
                <Send size={20} /> SEND FEEDBACK
              </button>
            </form>
          </div>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-10 md:space-y-12 animate-fade" style={{ animationDelay: '0.2s' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 md:mb-8 text-center sm:text-left">
            <h2 className="text-xl md:text-3xl font-black italic uppercase tracking-tighter text-[#1a1a1a]">Community Feed</h2>
            <div className="px-5 md:px-6 py-2 md:py-3 glass-card rounded-full text-[8px] md:text-[10px] font-black flex items-center gap-2 md:gap-3 border border-orange-500/20 text-orange-600 shadow-lg shadow-orange-600/5 bg-white">
              <span className="w-2 md:w-3 h-2 md:h-3 bg-green-500 rounded-full animate-pulse"></span>
              LIVE STREAM
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {feedbacks.length > 0 ? (
              [...feedbacks].reverse().map((fb, idx) => (
                <div 
                  key={fb.id} 
                  className="glass-card card-hover p-8 md:p-10 animate-scale-up group border border-gray-100 relative overflow-hidden bg-white shadow-sm"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-6 md:mb-8">
                    <div className="flex items-center gap-4 md:gap-5 min-w-0">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-orange-600 text-white flex items-center justify-center text-xl md:text-2xl font-black italic shadow-lg shadow-orange-600/20 shrink-0">
                        {fb.userName?.charAt(0).toUpperCase() || '?'}
                      </div>
                      <div className="min-w-0">
                        <p className="font-black text-[#1a1a1a] italic uppercase text-lg md:text-xl tracking-tighter truncate">{fb.userName}</p>
                        <p className="text-[8px] md:text-[9px] text-gray-400 font-black uppercase tracking-widest">{new Date(fb.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                    <div className="flex gap-0.5 shrink-0">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star
                          key={star}
                          size={14}
                          className={`${fb.rating >= star ? 'text-orange-500 fill-orange-500' : 'text-gray-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 font-bold italic text-base md:text-lg leading-relaxed relative z-10">"{fb.comment}"</p>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 md:py-32 text-center glass-card rounded-[2.5rem] md:rounded-[4rem] border-4 border-dashed border-gray-100 px-6 bg-white">
                <Radio className="mx-auto mb-6 md:mb-8 text-gray-300 animate-pulse" size={70} />
                <h3 className="text-lg md:text-xl font-black text-gray-300 uppercase italic tracking-tighter">Waiting for feedback...</h3>
                <p className="text-gray-400 mt-2 md:mt-4 font-bold uppercase tracking-widest text-[9px] md:text-[10px]">Be the first to share your experience!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPage;
