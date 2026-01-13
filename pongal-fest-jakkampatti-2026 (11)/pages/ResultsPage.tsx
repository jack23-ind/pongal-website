
import React, { useState } from 'react';
import { useAppStore } from '../store.ts';
import { Trophy, Medal, Crown, Users, ChevronDown, ChevronUp, UserCheck, Award } from 'lucide-react';

const ResultsPage = () => {
  const { state } = useAppStore();
  const [openParticipantsId, setOpenParticipantsId] = useState<string | null>(null);
  const completedGames = state.games.filter(g => g.status === 'completed');

  const toggleParticipants = (id: string) => {
    setOpenParticipantsId(openParticipantsId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 min-h-screen">
      <div className="text-center mb-24 animate-fade">
        <h1 className="text-2xl md:text-3xl font-black mb-4 italic uppercase tracking-tighter">Champions Wall</h1>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">History is made by those who dare</p>
      </div>

      {completedGames.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {completedGames.map(game => {
            const gameParticipants = state.registrations.filter(r => r.gameId === game.id);
            const isOpen = openParticipantsId === game.id;

            return (
              <div 
                key={game.id} 
                className="glass-card card-hover p-8 md:p-12 group relative overflow-hidden flex flex-col"
              >
                {/* Background Decor */}
                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity rotate-12 group-hover:rotate-0 duration-700 pointer-events-none">
                  <Trophy size={180} />
                </div>
                
                {/* Game Header */}
                <div className="flex items-center gap-6 md:gap-8 mb-10 relative z-10">
                  <span className="text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-500">{game.emoji}</span>
                  <div>
                      <h3 className="text-3xl md:text-4xl font-black text-[#1a1a1a] italic uppercase tracking-tighter leading-none mb-1">{game.nameTa}</h3>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{game.name}</p>
                  </div>
                </div>

                {/* Winners Podium */}
                <div className="space-y-6 relative z-10 flex-grow">
                  <div className="bg-yellow-50 border border-yellow-100 p-6 md:p-8 rounded-[2rem] flex items-center gap-6 shadow-xl shadow-yellow-500/5 hover:border-yellow-400 transition-colors">
                    <div className="p-4 bg-yellow-400 rounded-2xl text-white shadow-lg shadow-yellow-400/40 group-hover:scale-110 transition-transform">
                      <Crown size={28} />
                    </div>
                    <div>
                      <p className="text-yellow-600 text-[10px] font-black uppercase tracking-widest mb-1">Winner 🏆</p>
                      <p className="text-2xl font-black text-[#1a1a1a] italic uppercase tracking-tighter">{game.winner || 'Pending'}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-100 p-6 md:p-8 rounded-[2rem] flex items-center gap-6 shadow-xl shadow-gray-400/5 hover:border-gray-300 transition-colors">
                    <div className="p-4 bg-gray-400 rounded-2xl text-white shadow-lg shadow-gray-400/40 group-hover:scale-110 transition-transform">
                      <Medal size={28} />
                    </div>
                    <div>
                      <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Runner Up 🥈</p>
                      <p className="text-2xl font-black text-[#1a1a1a] italic uppercase tracking-tighter">{game.runner || 'Pending'}</p>
                    </div>
                  </div>

                  {game.thirdPlace && (
                    <div className="bg-orange-50 border border-orange-100 p-6 md:p-8 rounded-[2rem] flex items-center gap-6 shadow-xl shadow-orange-500/5 hover:border-orange-300 transition-colors animate-fade">
                      <div className="p-4 bg-orange-400 rounded-2xl text-white shadow-lg shadow-orange-400/40 group-hover:scale-110 transition-transform">
                        <Award size={28} />
                      </div>
                      <div>
                        <p className="text-orange-600 text-[10px] font-black uppercase tracking-widest mb-1">3rd Place 🥉</p>
                        <p className="text-2xl font-black text-[#1a1a1a] italic uppercase tracking-tighter">{game.thirdPlace}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Participants Accordion Trigger */}
                <div className="mt-8 relative z-10">
                  <button 
                    onClick={() => toggleParticipants(game.id)}
                    className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${
                      isOpen ? 'bg-[#1a1a1a] text-white border-[#1a1a1a]' : 'bg-white border-gray-100 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Users size={18} className={isOpen ? 'text-orange-500' : 'text-gray-400'} />
                      <span className="font-black italic uppercase tracking-tighter text-sm">Participants ({gameParticipants.length})</span>
                    </div>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>

                  {/* Accordion Content */}
                  {isOpen && (
                    <div className="mt-4 p-4 bg-gray-50/80 backdrop-blur-sm rounded-2xl border border-gray-100 animate-fade max-h-64 overflow-y-auto custom-scrollbar">
                      {gameParticipants.length > 0 ? (
                        <div className="space-y-3">
                          {gameParticipants.map((p, idx) => (
                            <div key={p.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 font-black text-[10px] shrink-0">
                                  {idx + 1}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-black text-[#1a1a1a] italic uppercase text-xs tracking-tighter truncate">{p.playerName}</p>
                                  <p className="text-[7px] text-gray-400 uppercase font-black tracking-widest truncate">{p.teamName || 'Individual'}</p>
                                </div>
                              </div>
                              <UserCheck size={14} className="text-green-500 shrink-0" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8 opacity-40">
                          <p className="text-gray-400 font-black uppercase tracking-widest text-[9px] italic">No records found</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-between opacity-60 relative z-10">
                  <span className="text-gray-400 font-black text-[10px] uppercase tracking-widest">{game.date} • FINAL</span>
                  <span className="text-[9px] bg-orange-50 px-4 py-1.5 rounded-full text-orange-600 font-black uppercase border border-orange-100">Official Result</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-40 glass rounded-[5rem] border-4 border-dashed border-gray-200 shadow-sm animate-fade max-w-4xl mx-auto">
           <Trophy className="mx-auto text-gray-200 mb-10 opacity-30 animate-bounce" size={140} />
           <h2 className="text-xl md:text-2xl font-black text-gray-300 italic uppercase tracking-tighter">Championships In Progress</h2>
           <p className="text-gray-400 mt-6 font-bold uppercase tracking-widest text-[10px] opacity-70">The first winners will be listed here immediately after the finals.</p>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
