
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, List, UserPlus, Trophy, MessageSquare, ShieldCheck, Menu, X, Wifi, Radio, Cloud, CloudOff, RefreshCw } from 'lucide-react';
import HomePage from './pages/HomePage.tsx';
import GameListPage from './pages/GameListPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';
import ResultsPage from './pages/ResultsPage.tsx';
import FeedbackPage from './pages/FeedbackPage.tsx';
import AdminDashboard from './pages/AdminDashboard.tsx';
import { POPUP_IMAGES } from './constants.ts';
import { AppProvider, useAppStore } from './store.ts';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isSyncing, isCloudActive, forceSync } = useAppStore();

  const navLinks = [
    { name: 'HOME', path: '/', icon: Home },
    { name: 'GAMES LIST', path: '/games', icon: List },
    { name: 'REGISTER', path: '/register', icon: UserPlus },
    { name: 'RESULTS', path: '/results', icon: Trophy },
    { name: 'FEEDBACK', path: '/feedback', icon: MessageSquare },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#1a1a1a] text-white h-20 shadow-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          <Link to="/" className="flex items-center gap-3">
             <div className="bg-orange-500 p-2 rounded-xl shadow-lg relative">
                <Trophy size={28} className="text-white" />
                <div className={`absolute -top-1 -right-1 w-3 h-3 ${isCloudActive ? 'bg-green-500' : 'bg-red-500'} rounded-full border-2 border-[#1a1a1a] animate-pulse`}></div>
             </div>
             <div>
                <h1 className="text-xl font-black leading-tight tracking-tighter uppercase italic">Pongal Live</h1>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">Jakkampatti 2026</p>
                  <span className="text-[8px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-black flex items-center gap-1">
                    <Wifi size={8} /> LIVE
                  </span>
                </div>
             </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest transition-all ${
                  location.pathname === link.path 
                    ? 'text-orange-400' 
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <link.icon size={16} />
                {link.name}
              </Link>
            ))}
            <div className="h-6 w-px bg-white/10 mx-4"></div>
            
            <button 
              onClick={(e) => { e.preventDefault(); forceSync(); }}
              className={`p-2 rounded-full hover:bg-white/5 transition-all ${isSyncing ? 'animate-spin text-orange-500' : 'text-gray-400'}`}
              title="Sync with Cloud"
            >
              <RefreshCw size={18} />
            </button>

            <Link 
              to="/admin" 
              className="flex items-center gap-2 px-6 py-3 bg-orange-600 rounded-full text-xs font-black tracking-widest hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/30 uppercase ml-4"
            >
              <ShieldCheck size={16} /> Admin
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <div className={`transition-opacity duration-300`}>
               {isCloudActive ? <Cloud size={20} className="text-green-500" /> : <CloudOff size={20} className="text-red-500" />}
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#1a1a1a] border-t border-white/5 animate-fade p-4 shadow-2xl">
          <div className="space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 text-sm font-black tracking-widest text-gray-300 hover:text-white p-4 hover:bg-white/5 rounded-2xl"
              >
                <link.icon size={20} />
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-4 text-sm font-black tracking-widest bg-orange-600/10 text-orange-500 p-4 rounded-2xl"
            >
              <ShieldCheck size={20} /> ADMIN DASHBOARD
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const LiveScoreMarquee = () => {
  const { state } = useAppStore();
  const liveGames = state?.games?.filter(g => g.status === 'live') || [];
  
  if (liveGames.length === 0) return null;

  return (
    <div className="bg-orange-600 text-white h-10 flex items-center overflow-hidden fixed bottom-0 w-full z-[40] shadow-[0_-10px_30px_rgba(234,88,12,0.3)]">
      <div className="whitespace-nowrap flex animate-scroll py-2">
        {Array.from({ length: 4 }).map((_, i) => (
           <React.Fragment key={i}>
             {liveGames.map(game => (
               <span key={`${i}-${game.id}`} className="mx-10 flex items-center gap-3 font-black text-xs uppercase italic tracking-widest">
                 <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                 {game.emoji} {game.name}: {game.team1Score} - {game.team2Score}
               </span>
             ))}
           </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [showPopup, setShowPopup] = useState(true);
  const [popupIdx, setPopupIdx] = useState(0);

  useEffect(() => {
    if (showPopup) {
      const interval = setInterval(() => {
        setPopupIdx(prev => (prev + 1) % POPUP_IMAGES.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [showPopup]);

  return (
    <AppProvider>
      <HashRouter>
        <div className="min-h-screen pt-20 flex flex-col pb-10">
          <Navbar />
          <LiveScoreMarquee />
          {showPopup && (
             <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4 bg-black/90 backdrop-blur-2xl animate-fade">
                <div className="relative max-w-4xl w-full bg-[#1a1a1a] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(234,88,12,0.3)] animate-scale-up border-2 border-white/10">
                  <div className="w-full h-[60vh] md:h-[75vh] relative bg-black flex items-center justify-center">
                    {POPUP_IMAGES.map((img, idx) => (
                      <img 
                        key={idx}
                        src={img} 
                        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${idx === popupIdx ? 'opacity-100' : 'opacity-0'}`} 
                        alt="Festival Poster"
                        loading="eager"
                      />
                    ))}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
                  </div>
                  <div className="p-4 md:p-8 bg-[#1a1a1a] text-center border-t border-white/5">
                    <button 
                      onClick={() => setShowPopup(false)} 
                      className="w-full py-4 md:py-6 bg-orange-600 text-white rounded-xl md:rounded-2xl font-black text-xl md:text-3xl hover:bg-orange-700 hover:scale-[1.01] transition-all shadow-2xl shadow-orange-600/40 tracking-tighter uppercase glow-btn flex items-center justify-center gap-4 italic"
                    >
                      ENTER FESTIVAL ARENA
                    </button>
                  </div>
                  <button 
                    onClick={() => setShowPopup(false)}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-red-600 text-white rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
          )}
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/games" element={<GameListPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <footer className="bg-[#1a1a1a] py-10 px-4 text-center text-white border-t border-white/5 mb-10">
            <h3 className="text-lg md:text-xl font-black text-orange-500 mb-1 italic tracking-tighter uppercase">"Pongalo Pongal!"</h3>
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter italic">Jakkampatti Pongal 2026</h2>
            <div className="mt-6 text-gray-500 text-[10px] font-bold tracking-widest uppercase">
              © 2026 Organizers Control Unit • Jakkampatti Village
            </div>
          </footer>
        </div>
      </HashRouter>
    </AppProvider>
  );
};

export default App;
