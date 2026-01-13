
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store';
import { Trophy, Users, X, ArrowRight, UserCheck, ChevronDown, ChevronUp, ScrollText, Medal, Crown } from 'lucide-react';

const GameListPage = () => {
  const { state } = useAppStore();
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const games = state.games || [];
  
  const selectedGame = games.find(g => g.id === selectedGameId);
  const participants = state.registrations?.filter(r => r.gameId === selectedGameId) || [];

  const handleOpenModal = (id: string) => {
    setSelectedGameId(id);
    setShowRules(false);
    setShowParticipants(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 min-h-screen">
      <div className="text-center mb-12 md:mb-24 animate-fade px-4">
        <h1 className="text-3xl md:text-5xl font-black mb-4 italic uppercase tracking-tighter">THE ARENA</h1>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] md:text-sm">Explore competitions & secure your spot</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-10">
        {games.map((game, index) => (
          <button 
            key={game.id} 
            type="button"
            onClick={() => handleOpenModal(game.id)}
            style={{ animationDelay: `${index * 50}ms` }}
            className="group animate-fade glass-card card-hover p-6 md:p-12 text-center flex flex-col items-center justify-center gap-6 md:gap-8 cursor-pointer relative overflow-hidden h-full min-h-[280px]"
          >
            <div className="text-6xl md:text-8xl group-hover:scale-125 transition-transform duration-500 group-hover:rotate-6 drop-shadow-2xl">
              {game.emoji}
            </div>
            <div>
              <h3 className="text-2xl md:text-4xl font-black text-[#1a1a1a] italic uppercase tracking-tighter mb-2 leading-none transition-colors group-hover:text-orange-600">{game.nameTa}</h3>
              <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest">{game.name}</p>
            </div>
            <div className="flex gap-2">
              {game.status === 'live' && (
                <span className="px-3 py-1 bg-red-600 text-white text-[9px] font-black uppercase rounded-full animate-pulse shadow-lg shadow-red-600/30">Live</span>
              )}
              {game.status === 'completed' && (
                <span className="px-3 py-1 bg-yellow-500 text-white text-[9px] font-black uppercase rounded-full shadow-lg shadow-yellow-500/30">Finished</span>
              )}
            </div>
            <div className="absolute inset-0 bg-orange-600/0 group-hover:bg-orange-600/5 transition-colors duration-500 pointer-events-none"></div>
          </button>
        ))}
        <div className="glass p-8 md:p-12 rounded-[2.5rem] border-4 border-dashed border-gray-200 flex flex-col items-center justify-center opacity-50 grayscale group hover:grayscale-0 transition-all min-h-[280px]">
           <Trophy size={48} className="text-gray-300 group-hover:text-orange-300 mb-4 transition-colors" />
           <p className="text-[10px] font-black text-gray-400 group-hover:text-orange-400 uppercase tracking-widest text-center">New Events<br/>Loading Soon</p>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedGameId && selectedGame && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 bg-black/80 backdrop-blur-2xl animate-fade overflow-hidden">
          <div className="bg-white w-full max-w-4xl rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] animate-scale-up relative max-h-[90vh] flex flex-col border border-white/20">
            <button 
              onClick={() => setSelectedGameId(null)} 
              className="absolute top-6 right-6 p-4 bg-gray-100 rounded-2xl text-gray-400 hover:text-red-500 hover:bg-gray-200 transition-all cursor-pointer z-20"
            >
              <X size={24} />
            </button>

            <div className="overflow-y-auto custom-scrollbar p-6 md:p-16">
               <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-10 md:mb-16 text-center md:text-left">
                  <div className="w-24 h-24 md:w-40 md:h-40 bg-orange-50 rounded-[2rem] md:rounded-[3.5rem] flex items-center justify-center text-6xl md:text-9xl shadow-inner shrink-0 border border-orange-100/50">
                    {selectedGame.emoji}
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-6xl font-black text-[#1a1a1a] italic uppercase tracking-tighter leading-tight">{selectedGame.nameTa}</h2>
                    <p className="text-orange-600 font-black text-xs md:text-sm uppercase tracking-[0.2em] md:tracking-[0.4em] mt-3 md:mt-4">{selectedGame.name} • {selectedGame.category}</p>
                  </div>
               </div>

               {/* Results if Completed */}
               {selectedGame.status === 'completed' && (
                 <div className="bg-yellow-50/50 p-6 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-yellow-100 mb-10 md:mb-14 animate-fade">
                    <h3 className="text-2xl md:text-3xl font-black italic text-yellow-700 mb-8 md:mb-10 flex items-center gap-4 uppercase tracking-tighter">
                      <Trophy size={28} /> Victory Podium
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                      <div className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-yellow-200 flex items-center gap-6 shadow-2xl shadow-yellow-600/5">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-yellow-400 rounded-2xl md:rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg">
                          <Crown size={32} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mb-1">Champion</p>
                          <p className="text-2xl md:text-3xl font-black italic text-[#1a1a1a] uppercase tracking-tighter">{selectedGame.winner || 'Pending'}</p>
                        </div>
                      </div>
                      <div className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-gray-200 flex items-center gap-6 shadow-2xl shadow-gray-400/5">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-400 rounded-2xl md:rounded-3xl flex items-center justify-center text-white shrink-0 shadow-lg">
                          <Medal size={32} />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Runner Up</p>
                          <p className="text-2xl md:text-3xl font-black italic text-[#1a1a1a] uppercase tracking-tighter">{selectedGame.runner || 'Pending'}</p>
                        </div>
                      </div>
                    </div>
                 </div>
               )}

               {/* Rules Accordion */}
               <div className="mb-4 md:mb-6">
                  <button 
                    onClick={() => { setShowRules(!showRules); setShowParticipants(false); }}
                    className={`w-full flex items-center justify-between p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border transition-all group ${showRules ? 'bg-orange-600 border-orange-600 text-white shadow-xl shadow-orange-600/30' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-[#1a1a1a]'}`}
                  >
                    <div className="flex items-center gap-5">
                      <ScrollText className={`${showRules ? 'text-white' : 'text-orange-600'} shrink-0`} size={24} />
                      <span className="font-black italic uppercase tracking-tighter text-xl md:text-2xl text-left">Rules & Regulations</span>
                    </div>
                    {showRules ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </button>
                  {showRules && (
                    <div className="mt-6 p-8 md:p-12 bg-white border border-gray-100 rounded-[2rem] md:rounded-[3rem] animate-fade shadow-inner">
                      <ul className="space-y-6 md:space-y-8">
                        {selectedGame.rules.map((rule, idx) => (
                          <li key={idx} className="flex gap-6 md:gap-8 items-start">
                            <span className="w-8 h-8 md:w-10 md:h-10 rounded-2xl md:rounded-3xl bg-orange-100 text-orange-600 text-xs md:text-sm font-black flex items-center justify-center flex-shrink-0 mt-1">{idx + 1}</span>
                            <span className="text-base md:text-xl text-gray-600 font-bold leading-relaxed">{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
               </div>

               {/* Participants Accordion */}
               <div className="mb-12 md:mb-16">
                  <button 
                    onClick={() => { setShowParticipants(!showParticipants); setShowRules(false); }}
                    className={`w-full flex items-center justify-between p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border transition-all group ${showParticipants ? 'bg-[#1a1a1a] border-[#1a1a1a] text-white shadow-xl shadow-black/20' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-[#1a1a1a]'}`}
                  >
                    <div className="flex items-center gap-5">
                      <Users className={`${showParticipants ? 'text-orange-500' : 'text-orange-600'} shrink-0`} size={24} />
                      <span className="font-black italic uppercase tracking-tighter text-xl md:text-2xl text-left">Athletes ({participants.length})</span>
                    </div>
                    {showParticipants ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                  </button>
                  
                  {showParticipants && (
                    <div className="mt-6 p-4 md:p-12 bg-white border border-gray-100 rounded-[2rem] md:rounded-[3rem] animate-fade shadow-inner max-h-96 overflow-y-auto custom-scrollbar">
                      {participants.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                          {participants.map((p, idx) => (
                            <div key={p.id} className="flex items-center justify-between p-5 md:p-8 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100 group hover:border-orange-300 transition-all">
                              <div className="flex items-center gap-5">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-orange-600 font-black text-xs border border-gray-100 shrink-0">
                                  {idx + 1}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-black text-[#1a1a1a] italic uppercase text-lg md:text-xl tracking-tighter truncate">{p.playerName}</p>
                                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest truncate">{p.teamName || 'Independent'}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4 shrink-0">
                                <span className="text-xs font-black text-gray-400 bg-white px-3 py-1 rounded-xl border border-gray-100">AGE {p.age}</span>
                                <UserCheck size={20} className="text-green-500" />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-16 md:py-24 opacity-40">
                          <Users className="mx-auto mb-6 text-gray-300" size={64} />
                          <p className="text-gray-400 font-black uppercase tracking-widest text-xs italic">Registration desk is open. Be the first!</p>
                        </div>
                      )}
                    </div>
                  )}
               </div>

               {/* Action Buttons */}
               <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <button 
                    onClick={() => setSelectedGameId(null)}
                    className="flex-1 h-16 md:h-24 bg-gray-100 text-[#1a1a1a] rounded-2xl md:rounded-[3rem] font-black text-lg md:text-2xl uppercase tracking-tighter flex items-center justify-center gap-4 hover:bg-gray-200 transition-all italic border-2 border-transparent"
                  >
                    <X size={24} className="md:w-8 md:h-8" /> CANCEL
                  </button>
                  {selectedGame.status !== 'completed' && (
                    <Link 
                      to={`/register?gameId=${selectedGameId}`}
                      className="flex-[2] h-16 md:h-24 bg-orange-600 text-white rounded-2xl md:rounded-[3rem] font-black text-lg md:text-2xl uppercase tracking-tighter flex items-center justify-center gap-4 hover:bg-orange-700 transition-all shadow-2xl shadow-orange-600/30 glow-btn italic"
                    >
                      REGISTER NOW <ArrowRight size={24} className="md:w-8 md:h-8" />
                    </Link>
                  )}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameListPage;
