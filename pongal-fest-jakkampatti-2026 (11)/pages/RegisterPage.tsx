
import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { User, Users, Hash, CheckCircle, Trophy, AlertCircle, ArrowRight, ChevronDown } from 'lucide-react';

const RegisterPage = () => {
  const { state, addRegistration } = useAppStore();
  const location = useLocation();
  
  // Get gameId from URL search params if present
  const queryParams = new URLSearchParams(location.search);
  const initialGameId = queryParams.get('gameId') || '';

  const [formData, setFormData] = useState({
    gameId: initialGameId,
    playerName: '',
    age: '',
    teamName: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Sync gameId if user navigates back to registration with a different game selected
  useEffect(() => {
    if (initialGameId) {
      setFormData(prev => ({ ...prev, gameId: initialGameId }));
      setSubmitted(false);
    }
  }, [initialGameId, location.search]);

  // Scroll to top when submission status changes
  useEffect(() => {
    if (submitted) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [submitted]);

  // Safeguard state values
  const games = state.games || [];
  const registrations = state.registrations || [];

  const selectedGame = games.find(g => g.id === formData.gameId);
  const hasConfiguredTeams = selectedGame?.isTeamGame && selectedGame.teamNames && selectedGame.teamNames.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const ageNum = parseInt(formData.age);
    if (!formData.gameId) {
      setError('Please select a game.');
      return;
    }
    if (!formData.playerName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (isNaN(ageNum) || ageNum < 5) {
      setError('Please enter a valid age (min 5).');
      return;
    }
    
    // Only require team selection if it's a team game AND the admin has provided team names
    if (hasConfiguredTeams && !formData.teamName.trim()) {
      setError('Please select your team for this event.');
      return;
    }

    addRegistration({
      id: Math.random().toString(36).substr(2, 9),
      gameId: formData.gameId,
      playerName: formData.playerName,
      age: ageNum,
      teamName: hasConfiguredTeams ? formData.teamName : undefined,
      timestamp: Date.now()
    });

    setSubmitted(true);
    setFormData({ 
      gameId: initialGameId, 
      playerName: '', 
      age: '', 
      teamName: '' 
    });
  };

  const resetForm = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setSubmitted(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-24 min-h-screen">
      <div className="text-center mb-12 animate-fade">
        <h1 className="text-3xl md:text-5xl font-black mb-4 bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent italic uppercase tracking-tighter">
          Registration Desk
        </h1>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Jakkampatti Pongal 2026</p>
      </div>

      <div className="bg-white p-8 md:p-16 rounded-[4rem] shadow-2xl border border-gray-100 relative overflow-hidden animate-scale-up">
        {submitted ? (
          <div className="py-10 text-center animate-scale-up">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-green-50 rounded-full mb-8 shadow-inner">
                <CheckCircle size={64} className="text-green-500" />
            </div>
            <h2 className="text-xl md:text-2xl font-black mb-4 italic uppercase tracking-tighter">Success!</h2>
            <p className="text-gray-400 mb-12 text-lg max-w-md mx-auto font-medium">You are officially registered. Your name will now appear in the participants list.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button 
                  type="button"
                  onClick={resetForm}
                  className="px-10 py-5 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-[2rem] transition-all shadow-xl shadow-orange-600/30 uppercase text-sm tracking-widest glow-btn"
                >
                  Register Another
                </button>
                <Link 
                  to="/games"
                  className="px-10 py-5 bg-gray-100 hover:bg-gray-200 text-[#1a1a1a] font-black rounded-[2rem] transition-all uppercase text-sm tracking-widest flex items-center justify-center gap-2"
                >
                  View Game List <ArrowRight size={18} />
                </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-10">
            {error && (
              <div className="p-5 bg-red-50 border border-red-100 rounded-[2rem] flex items-center gap-3 text-red-600 animate-fade">
                <AlertCircle size={24} />
                <span className="font-black uppercase text-xs tracking-widest">{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Game Selection */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Competition</label>
                <div className="relative group">
                  <select
                    required
                    value={formData.gameId}
                    onChange={(e) => {
                        setFormData({ ...formData, gameId: e.target.value, teamName: '' });
                    }}
                    className="w-full h-16 bg-gray-50 border border-gray-100 rounded-[2rem] px-14 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all appearance-none font-bold text-[#1a1a1a] cursor-pointer"
                  >
                    <option value="">Choose a match...</option>
                    {games.filter(g => g.status !== 'completed').map(game => (
                      <option key={game.id} value={game.id}>
                        {game.emoji} {game.nameTa} ({game.name})
                      </option>
                    ))}
                  </select>
                  <Trophy className="absolute left-6 top-1/2 -translate-y-1/2 text-orange-500" size={20} />
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                </div>
              </div>

              {/* Player Name */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                <div className="relative group">
                  <input
                    type="text"
                    required
                    placeholder="Enter player name"
                    value={formData.playerName}
                    onChange={(e) => setFormData({ ...formData, playerName: e.target.value })}
                    className="w-full h-16 bg-gray-50 border border-gray-100 rounded-[2rem] px-14 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-bold text-[#1a1a1a]"
                  />
                  <User className="absolute left-6 top-1/2 -translate-y-1/2 text-orange-500" size={20} />
                </div>
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Age</label>
                <div className="relative group">
                  <input
                    type="number"
                    required
                    min="5"
                    max="99"
                    placeholder="E.g. 21"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full h-16 bg-gray-50 border border-gray-100 rounded-[2rem] px-14 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-bold text-[#1a1a1a]"
                  />
                  <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-orange-500" size={20} />
                </div>
              </div>

              {/* Team Selection - Strictly Conditional */}
              {hasConfiguredTeams && (
                <div className="space-y-2 animate-scale-up">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Select Your Team</label>
                  <div className="relative group">
                    <select
                      required
                      value={formData.teamName}
                      onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                      className="w-full h-16 bg-gray-50 border border-gray-100 rounded-[2rem] px-14 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all appearance-none font-bold text-[#1a1a1a] cursor-pointer"
                    >
                      <option value="">Select a team...</option>
                      {selectedGame.teamNames?.map((t, idx) => (
                        <option key={idx} value={t}>{t}</option>
                      ))}
                    </select>
                    <Users className="absolute left-6 top-1/2 -translate-y-1/2 text-orange-500" size={20} />
                    <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-20 bg-orange-600 text-white font-black text-2xl rounded-[2.5rem] shadow-2xl shadow-orange-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-4 glow-btn uppercase tracking-tighter italic"
            >
              REGISTER NOW <ArrowRight size={28} />
            </button>
          </form>
        )}
      </div>

      {/* Quick Stats */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Registered Athletes', value: registrations.length, icon: User },
          { label: 'Available Matches', value: games.filter(g => g.status !== 'completed').length, icon: Trophy },
          { label: 'Latest Joiner', value: registrations[registrations.length - 1]?.playerName || 'None', icon: Users },
          { label: 'Event Status', value: 'LIVE', icon: AlertCircle, color: 'text-green-500' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4">
             <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500">
               <stat.icon size={20} />
             </div>
             <div>
               <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
               <p className={`text-xl font-black italic uppercase tracking-tighter ${stat.color || 'text-[#1a1a1a]'}`}>{stat.value}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegisterPage;
