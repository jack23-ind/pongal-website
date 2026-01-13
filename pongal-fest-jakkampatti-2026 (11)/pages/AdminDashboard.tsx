
import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store.ts';
import { ADMIN_CREDENTIALS } from '../constants.ts';
import { Game, GameStatus, CompetitionType } from '../types.ts';
import { 
  Shield, Plus, Trash2, Edit3, X, 
  List, Activity, Clock, Settings,
  Users, MessageSquare, CheckCircle, Save,
  Trophy, LayoutDashboard, LogOut, ChevronRight,
  Flame, Calendar, MapPin, Smile, ChevronDown,
  Medal, Users2, User, Award, Check, Crown
} from 'lucide-react';

type AdminTab = 'overview' | 'list' | 'scoring' | 'pending' | 'manage';

const AdminDashboard = () => {
  const { state, updateGames, setBroadcast } = useAppStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [broadcastMsg, setBroadcastMsg] = useState(state.broadcast || '');

  // Finalizing Results State
  const [finalizingGameId, setFinalizingGameId] = useState<string | null>(null);
  const [podium, setPodium] = useState({ winner: '', runner: '', third: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const admin = ADMIN_CREDENTIALS.find(
      (a) => a.username === credentials.username && a.password === credentials.password
    );
    if (admin) {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials!');
    }
  };

  const handleSaveGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGame) return;

    const gameToSave = {
      ...editingGame,
      id: editingGame.id || Math.random().toString(36).substr(2, 9),
      isTeamGame: editingGame.competitionType === 'team',
      team1Name: editingGame.teamNames?.[0] || (editingGame.competitionType === 'team' ? 'Team A' : 'Player 1'),
      team2Name: editingGame.teamNames?.[1] || (editingGame.competitionType === 'team' ? 'Team B' : 'Player 2'),
      venue: editingGame.venue || 'Jakkampatti Arena',
      category: editingGame.category || 'Festival Game'
    };

    let newGames;
    if (state.games.find(g => g.id === gameToSave.id)) {
      newGames = state.games.map(g => g.id === gameToSave.id ? gameToSave : g);
    } else {
      newGames = [...state.games, gameToSave];
    }
    
    updateGames(newGames);
    setIsFormOpen(false);
    setEditingGame(null);
  };

  const deleteGame = (id: string) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      updateGames(state.games.filter(g => g.id !== id));
    }
  };

  const startNewGame = () => {
    setEditingGame({
      id: '',
      name: '',
      nameTa: '',
      venue: 'Jakkampatti Arena',
      date: new Date().toISOString().split('T')[0],
      time: '10:00 AM',
      category: 'Festival Game',
      emoji: '🏆',
      status: 'upcoming',
      competitionType: 'team',
      rules: ['Standard rules apply', 'Referee decision is final'],
      isTeamGame: true,
      teamNames: ['Team A', 'Team B'],
      team1Score: 0,
      team2Score: 0
    });
    setIsFormOpen(true);
  };

  const updateScore = (gameId: string, team: 1 | 2, delta: number) => {
    const newGames = state.games.map(g => {
      if (g.id === gameId) {
        const field = team === 1 ? 'team1Score' : 'team2Score';
        return { ...g, [field]: Math.max(0, (g[field as keyof Game] as number || 0) + delta) };
      }
      return g;
    });
    updateGames(newGames);
  };

  // Open the finalization modal
  const openFinalizeModal = (game: Game) => {
    const winnerName = (game.team1Score || 0) > (game.team2Score || 0) ? (game.team1Name || 'P1') : (game.team2Name || 'P2');
    const runnerName = (game.team1Score || 0) > (game.team2Score || 0) ? (game.team2Name || 'P2') : (game.team1Name || 'P1');
    
    setPodium({
      winner: winnerName,
      runner: runnerName,
      third: ''
    });
    setFinalizingGameId(game.id);
  };

  // Submit the final results
  const confirmFinishGame = () => {
    if (!finalizingGameId) return;
    
    const newGames = state.games.map(g => {
      if (g.id === finalizingGameId) {
        return { 
          ...g, 
          status: 'completed' as GameStatus, 
          winner: podium.winner, 
          runner: podium.runner,
          thirdPlace: podium.third 
        };
      }
      return g;
    });
    
    updateGames(newGames);
    setFinalizingGameId(null);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#0d0d0d] relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="w-full max-w-md glass-dark p-12 rounded-[3rem] border border-white/10 shadow-2xl relative z-10 animate-scale-up">
          <div className="text-center mb-10">
            <div className="inline-flex p-5 bg-orange-600 rounded-[2rem] text-white shadow-2xl shadow-orange-600/30 mb-6">
              <Shield size={40} />
            </div>
            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-2">Admin Control</h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Jakkampatti Pongal 2026</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Authorized ID</label>
              <input type="text" required className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl px-6 outline-none focus:border-orange-600 font-bold text-white text-lg" placeholder="Username" value={credentials.username} onChange={(e) => setCredentials({ ...credentials, username: e.target.value })} />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Security Key</label>
              <input type="password" required className="w-full h-16 bg-white/5 border border-white/10 rounded-2xl px-6 outline-none focus:border-orange-600 font-bold text-white text-lg tracking-widest" placeholder="••••••••" value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} />
            </div>
            <button type="submit" className="w-full h-20 bg-orange-600 text-white font-black text-xl rounded-2xl shadow-2xl shadow-orange-600/30 hover:scale-[1.02] transition-all glow-btn uppercase italic tracking-tighter mt-4">SECURE LOGIN</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      <aside className="w-full md:w-80 bg-[#1a1a1a] p-8 flex flex-col h-auto md:h-screen md:sticky md:top-0 z-40 border-r border-white/5">
        <div className="flex items-center gap-4 mb-16">
          <div className="bg-orange-600 p-3 rounded-2xl text-white shadow-xl shadow-orange-600/20">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-white italic tracking-tighter leading-none">PANEL</h1>
            <p className="text-orange-500 font-black text-[8px] uppercase tracking-widest mt-1">Jakkampatti Unit</p>
          </div>
        </div>
        <nav className="flex-grow space-y-4">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'OVERVIEW' },
            { id: 'list', icon: List, label: 'GAME LIST' },
            { id: 'scoring', icon: Activity, label: 'ACTIVE SCORING' },
            { id: 'pending', icon: Clock, label: 'PENDING' },
            { id: 'manage', icon: Settings, label: 'MANAGE GAMES' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)} 
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${activeTab === tab.id ? 'bg-orange-600 text-white shadow-2xl shadow-orange-600/40 translate-x-2' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>
        <button onClick={() => setIsLoggedIn(false)} className="mt-10 flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest text-red-500 hover:bg-red-500/10 transition-all border border-red-500/20"><LogOut size={18} /> LOGOUT</button>
      </aside>

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div>
            <p className="text-orange-600 font-black text-xs uppercase tracking-[0.4em] mb-2">Authenticated Session</p>
            <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] italic uppercase tracking-tighter">Control Center</h2>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-[2.5rem] shadow-sm border border-gray-100 w-full md:w-auto">
            <input 
              type="text" 
              className="bg-gray-100 rounded-2xl px-6 py-4 text-xs font-bold outline-none border border-transparent focus:border-orange-500 flex-grow md:min-w-[300px]" 
              placeholder="Live global announcement..."
              value={broadcastMsg} 
              onChange={(e) => setBroadcastMsg(e.target.value)} 
            />
            <button onClick={() => setBroadcast(broadcastMsg)} className="p-4 bg-orange-600 text-white rounded-2xl hover:scale-110 transition-transform shadow-xl shadow-orange-600/20"><Save size={20} /></button>
          </div>
        </header>

        <div className="animate-fade">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'TOTAL GAMES', val: state.games.length, icon: List, color: 'bg-blue-600' },
                { label: 'LIVE EVENTS', val: state.games.filter(g => g.status === 'live').length, icon: Activity, color: 'bg-red-600' },
                { label: 'REGISTRATIONS', val: state.registrations.length, icon: Users, color: 'bg-orange-600' },
                { label: 'FEEDBACKS', val: state.feedbacks.length, icon: MessageSquare, color: 'bg-purple-600' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col justify-between group hover:shadow-2xl transition-all">
                  <div className={`w-14 h-14 ${stat.color} rounded-[1.5rem] flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 transition-transform`}><stat.icon size={28} /></div>
                  <div><h3 className="text-4xl font-black text-[#1a1a1a] italic tracking-tighter mb-1">{stat.val}</h3><p className="text-gray-400 font-bold text-xs uppercase tracking-widest">{stat.label}</p></div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'list' && (
            <div className="bg-white rounded-[3rem] p-4 md:p-8 shadow-sm border border-gray-100 overflow-hidden">
               <div className="grid grid-cols-1 gap-4 md:hidden">
                 {state.games.map(game => (
                   <div key={game.id} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 space-y-4">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{game.emoji}</span>
                          <div>
                            <p className="font-black italic uppercase tracking-tighter text-[#1a1a1a]">{game.nameTa}</p>
                            <p className="text-[10px] text-gray-400 font-bold">{game.name} • {game.competitionType || 'Team'}</p>
                          </div>
                        </div>
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase ${
                          game.status === 'live' ? 'bg-red-500 text-white' :
                          game.status === 'completed' ? 'bg-green-500 text-white' :
                          'bg-blue-500 text-white'
                        }`}>{game.status}</span>
                     </div>
                     <div className="flex justify-between items-end pt-4 border-t border-gray-200/50">
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Schedule</p>
                          <p className="text-xs font-bold text-gray-600">{game.date} • {game.time}</p>
                        </div>
                        <div className="flex gap-2">
                           <button onClick={() => { setEditingGame(game); setIsFormOpen(true); }} className="p-4 bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-500/20"><Edit3 size={18} /></button>
                           <button onClick={() => deleteGame(game.id)} className="p-4 bg-red-500 text-white rounded-xl shadow-lg shadow-red-500/20"><Trash2 size={18} /></button>
                        </div>
                     </div>
                   </div>
                 ))}
               </div>

               <div className="hidden md:block overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="border-b border-gray-100">
                      <tr className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <th className="pb-6 pl-4">Game</th>
                        <th className="pb-6">Type</th>
                        <th className="pb-6">Status</th>
                        <th className="pb-6">Schedule</th>
                        <th className="pb-6 text-right pr-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {state.games.map(game => (
                        <tr key={game.id} className="group hover:bg-gray-50/50 transition-colors">
                          <td className="py-6 pl-4">
                            <div className="flex items-center gap-4">
                              <span className="text-3xl group-hover:scale-110 transition-transform">{game.emoji}</span>
                              <div>
                                <p className="font-black italic uppercase tracking-tighter text-[#1a1a1a]">{game.nameTa}</p>
                                <p className="text-[10px] text-gray-400 font-bold">{game.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-6">
                             <span className="text-[10px] font-black uppercase text-gray-500 italic tracking-widest">{game.competitionType || 'team'}</span>
                          </td>
                          <td className="py-6">
                             <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase ${
                               game.status === 'live' ? 'bg-red-50 text-red-600' :
                               game.status === 'completed' ? 'bg-green-50 text-green-600' :
                               'bg-blue-50 text-blue-600'
                             }`}>{game.status}</span>
                          </td>
                          <td className="py-6">
                            <p className="text-xs font-bold text-gray-500">{game.date}</p>
                            <p className="text-[10px] text-gray-400 font-medium">{game.time}</p>
                          </td>
                          <td className="py-6 text-right pr-4">
                            <div className="flex items-center justify-end gap-2">
                               <button onClick={() => { setEditingGame(game); setIsFormOpen(true); }} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"><Edit3 size={16} /></button>
                               <button onClick={() => deleteGame(game.id)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm"><Trash2 size={16} /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
               </div>
            </div>
          )}

          {activeTab === 'scoring' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {state.games.filter(g => g.status === 'live').map(game => (
                <div key={game.id} className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-all">
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-6">
                      <span className="text-5xl group-hover:rotate-12 transition-transform duration-500">{game.emoji}</span>
                      <div><h3 className="text-2xl font-black italic uppercase tracking-tighter">{game.nameTa}</h3><p className="text-[10px] text-orange-600 font-black uppercase tracking-[0.3em] mt-1">Live Arena Feed</p></div>
                    </div>
                    <button onClick={() => { setEditingGame(game); setIsFormOpen(true); }} className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-[#1a1a1a] hover:text-white transition-all"><Edit3 size={20} /></button>
                  </div>
                  <div className="space-y-12">
                    <div className="flex items-center justify-between">
                         <p className="font-black text-gray-400 uppercase italic text-base md:text-lg tracking-tighter truncate max-w-[120px]">{game.team1Name || 'P1'}</p>
                         <div className="flex items-center gap-3 md:gap-6">
                           <button onClick={() => updateScore(game.id, 1, -1)} className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-lg text-gray-400 hover:bg-red-600 hover:text-white transition-all">-</button>
                           <p className="text-5xl md:text-7xl font-black italic score-font text-orange-600 min-w-[70px] md:min-w-[100px] text-center">{game.team1Score || 0}</p>
                           <button onClick={() => updateScore(game.id, 1, 1)} className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-lg text-gray-400 hover:bg-orange-600 hover:text-white transition-all">+</button>
                         </div>
                    </div>
                    <div className="flex items-center justify-between">
                         <p className="font-black text-gray-400 uppercase italic text-base md:text-lg tracking-tighter truncate max-w-[120px]">{game.team2Name || 'P2'}</p>
                         <div className="flex items-center gap-3 md:gap-6">
                           <button onClick={() => updateScore(game.id, 2, -1)} className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-lg text-gray-400 hover:bg-red-600 hover:text-white transition-all">-</button>
                           <p className="text-5xl md:text-7xl font-black italic score-font text-[#1a1a1a] min-w-[70px] md:min-w-[100px] text-center">{game.team2Score || 0}</p>
                           <button onClick={() => updateScore(game.id, 2, 1)} className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-lg text-gray-400 hover:bg-orange-600 hover:text-white transition-all">+</button>
                         </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => openFinalizeModal(game)} 
                    className="w-full mt-12 py-6 bg-[#1a1a1a] text-white rounded-[2rem] font-black text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-green-600 transition-all shadow-2xl flex items-center justify-center gap-4"
                  >
                    FINISH GAME <Trophy size={18} />
                  </button>
                </div>
              ))}
              {state.games.filter(g => g.status === 'live').length === 0 && <div className="col-span-full py-40 text-center bg-white/50 rounded-[4rem] border-4 border-dashed border-gray-100"><Activity size={80} className="mx-auto mb-8 text-gray-200 animate-pulse" /><p className="font-black uppercase tracking-widest italic text-gray-300">No active matches at this moment.</p></div>}
            </div>
          )}

          {activeTab === 'pending' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {state.games.filter(g => g.status === 'upcoming').map(game => (
                 <div key={game.id} className="bg-white p-8 rounded-[3rem] border border-gray-100 flex items-center justify-between group hover:shadow-xl transition-all">
                    <div className="flex items-center gap-6">
                      <span className="text-4xl">{game.emoji}</span>
                      <div>
                        <h4 className="font-black italic uppercase tracking-tighter text-[#1a1a1a]">{game.nameTa}</h4>
                        <p className="text-[10px] text-gray-400 font-bold">{game.date} @ {game.time}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => updateGames(state.games.map(g => g.id === game.id ? { ...g, status: 'live' } : g))}
                      className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-orange-600/20 hover:scale-110 transition-transform"
                    >
                      GO LIVE
                    </button>
                 </div>
               ))}
            </div>
          )}

          {activeTab === 'manage' && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-center mb-12">
                <Trophy size={80} className="mx-auto text-orange-600 mb-6 animate-bounce" />
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">Event Architect</h3>
                <p className="text-gray-400 font-bold text-xs mt-2 uppercase tracking-widest">Create brand new festival competitions</p>
              </div>
              <button 
                onClick={startNewGame}
                className="group relative px-12 py-8 bg-white border border-gray-100 rounded-[3rem] shadow-xl hover:shadow-2xl transition-all flex items-center gap-6"
              >
                 <div className="p-4 bg-orange-600 text-white rounded-2xl group-hover:scale-125 transition-transform duration-500">
                    <Plus size={32} />
                 </div>
                 <div className="text-left">
                   <p className="text-2xl font-black italic uppercase tracking-tighter">Create New Game</p>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Open Registration & Arena</p>
                 </div>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Podium Results Confirmation Modal */}
      {finalizingGameId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/90 backdrop-blur-3xl animate-fade">
          <div className="w-full max-w-xl glass-dark p-10 rounded-[4rem] border border-white/10 shadow-[0_0_100px_rgba(234,88,12,0.2)] animate-scale-up relative">
            <button onClick={() => setFinalizingGameId(null)} className="absolute top-8 right-8 p-3 bg-white/5 text-gray-400 rounded-2xl hover:text-red-500 hover:bg-white/10 transition-all"><X size={24} /></button>
            
            <div className="text-center mb-12">
               <div className="inline-flex p-6 bg-yellow-500 rounded-[2rem] text-white shadow-2xl shadow-yellow-500/20 mb-8">
                  <Trophy size={48} />
               </div>
               <h2 className="text-3xl md:text-4xl font-black text-white italic uppercase tracking-tighter leading-none mb-3">Crown the Champions</h2>
               <p className="text-orange-500 font-bold uppercase tracking-[0.4em] text-[10px]">Verify and Record Podium Finishers</p>
            </div>

            <div className="space-y-8">
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-6 flex items-center gap-2">
                    <Crown size={14} className="text-yellow-400" /> Winner (1st Prize)
                  </label>
                  <input 
                    type="text" 
                    value={podium.winner} 
                    onChange={e => setPodium({...podium, winner: e.target.value})}
                    className="w-full h-16 bg-white/5 border border-white/10 rounded-[1.5rem] px-8 outline-none focus:border-yellow-500 font-black text-white italic text-xl uppercase tracking-tighter" 
                    placeholder="Enter winner name"
                  />
               </div>

               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-6 flex items-center gap-2">
                    <Medal size={14} className="text-gray-400" /> Runner Up (2nd Prize)
                  </label>
                  <input 
                    type="text" 
                    value={podium.runner} 
                    onChange={e => setPodium({...podium, runner: e.target.value})}
                    className="w-full h-16 bg-white/5 border border-white/10 rounded-[1.5rem] px-8 outline-none focus:border-gray-400 font-black text-white italic text-xl uppercase tracking-tighter" 
                    placeholder="Enter runner name"
                  />
               </div>

               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-6 flex items-center gap-2">
                    <Award size={14} className="text-orange-400" /> Third Place (Optional)
                  </label>
                  <input 
                    type="text" 
                    value={podium.third} 
                    onChange={e => setPodium({...podium, third: e.target.value})}
                    className="w-full h-16 bg-white/5 border border-white/10 rounded-[1.5rem] px-8 outline-none focus:border-orange-500 font-black text-white italic text-xl uppercase tracking-tighter opacity-70 focus:opacity-100" 
                    placeholder="Enter third place (optional)"
                  />
               </div>

               <div className="flex flex-col sm:flex-row gap-4 pt-6">
                 <button onClick={() => setFinalizingGameId(null)} className="flex-1 h-16 bg-white/5 text-gray-400 rounded-[1.5rem] font-black uppercase text-xs tracking-widest border border-white/10 hover:bg-white/10 transition-all">CANCEL</button>
                 <button onClick={confirmFinishGame} className="flex-[2] h-16 bg-green-600 text-white rounded-[1.5rem] font-black text-lg uppercase tracking-tighter italic flex items-center justify-center gap-4 hover:scale-[1.02] shadow-2xl shadow-green-600/20 transition-all">
                   <Check size={24} /> CONFIRM RESULTS
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Transparent Creation Form */}
      {isFormOpen && editingGame && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl animate-fade overflow-y-auto">
          <div className="w-full max-w-2xl glass-dark p-6 md:p-10 rounded-[2.5rem] border border-white/10 shadow-[0_0_80px_rgba(234,88,12,0.15)] animate-scale-up relative my-6">
             <button onClick={() => { setIsFormOpen(false); setEditingGame(null); }} className="absolute top-4 right-4 p-3 bg-white/5 text-gray-400 rounded-2xl hover:text-red-500 hover:bg-white/10 transition-all z-10"><X size={20} /></button>
             
             <div className="flex items-center gap-6 mb-8 text-left">
               <div className="p-4 bg-orange-600 rounded-2xl text-white shadow-xl shadow-orange-600/30"><Settings size={28} /></div>
               <div><h2 className="text-2xl md:text-3xl font-black text-white italic uppercase tracking-tighter leading-none">{editingGame.id ? 'Modify Arena' : 'New Arena'}</h2><p className="text-orange-500 font-bold uppercase tracking-[0.4em] mt-1 text-[9px]">Administrative Command Unit</p></div>
             </div>

             <form onSubmit={handleSaveGame} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-6">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Emoji (Symbol)</label>
                  <input type="text" required value={editingGame.emoji} onChange={e => setEditingGame({...editingGame, emoji: e.target.value})} className="w-full h-12 md:h-14 bg-white/5 border border-white/10 rounded-xl px-4 outline-none focus:border-orange-600 font-bold text-white text-2xl text-center" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Game Status</label>
                  <select value={editingGame.status} onChange={e => setEditingGame({...editingGame, status: e.target.value as GameStatus})} className="w-full h-12 md:h-14 bg-[#0d0d0d] border border-white/10 rounded-xl px-4 outline-none focus:border-orange-600 font-black text-white text-xs uppercase appearance-none cursor-pointer">
                    <option value="upcoming">Upcoming</option>
                    <option value="live">Live</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="col-span-full space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Competition Format</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      type="button" 
                      onClick={() => setEditingGame({...editingGame, competitionType: 'team'})}
                      className={`h-14 rounded-xl flex items-center justify-center gap-3 border transition-all font-black uppercase italic tracking-tighter text-xs ${editingGame.competitionType === 'team' ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20' : 'bg-white/5 border-white/10 text-gray-400'}`}
                    >
                      <Users2 size={18} /> Team
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setEditingGame({...editingGame, competitionType: 'individual'})}
                      className={`h-14 rounded-xl flex items-center justify-center gap-3 border transition-all font-black uppercase italic tracking-tighter text-xs ${editingGame.competitionType === 'individual' ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20' : 'bg-white/5 border-white/10 text-gray-400'}`}
                    >
                      <User size={18} /> Single
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Name (EN)</label>
                  <input type="text" required value={editingGame.name} onChange={e => setEditingGame({...editingGame, name: e.target.value})} className="w-full h-12 md:h-14 bg-white/5 border border-white/10 rounded-xl px-5 outline-none focus:border-orange-600 font-bold text-white text-sm" placeholder="e.g. Cricket" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Name (TA)</label>
                  <input type="text" required value={editingGame.nameTa} onChange={e => setEditingGame({...editingGame, nameTa: e.target.value})} className="w-full h-12 md:h-14 bg-white/5 border border-white/10 rounded-xl px-5 outline-none focus:border-orange-600 font-bold text-white text-sm" placeholder="e.g. கிரிக்கெட்" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Date</label>
                  <input type="date" required value={editingGame.date} onChange={e => setEditingGame({...editingGame, date: e.target.value})} className="w-full h-12 md:h-14 bg-white/5 border border-white/10 rounded-xl px-5 outline-none focus:border-orange-600 font-bold text-white text-sm appearance-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-4">Time</label>
                  <input type="text" required value={editingGame.time} onChange={e => setEditingGame({...editingGame, time: e.target.value})} className="w-full h-12 md:h-14 bg-white/5 border border-white/10 rounded-xl px-5 outline-none focus:border-orange-600 font-bold text-white text-sm" placeholder="e.g. 10:00 AM" />
                </div>

                <div className="col-span-full mt-6 flex flex-col md:flex-row gap-4">
                  <button type="button" onClick={() => { setIsFormOpen(false); setEditingGame(null); }} className="flex-1 h-14 bg-white/5 text-gray-400 rounded-xl font-black uppercase text-xs transition-all border border-white/10 hover:bg-white/10 order-2 md:order-1">DISCARD</button>
                  <button type="submit" className="flex-[2] h-14 bg-orange-600 text-white font-black text-base rounded-xl shadow-lg shadow-orange-600/30 hover:scale-[1.01] transition-all uppercase italic tracking-tighter order-1 md:order-2">LAUNCH ARENA</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
