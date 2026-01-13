
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store.ts';
import { SLIDER_IMAGES } from '../constants.ts';
import { Trophy, Radio, Megaphone, ArrowRight, Clock, MapPin } from 'lucide-react';

const HERO_SLIDE_IMAGES = [
  'https://i.ibb.co/TD4KwZf5/pn2.jpg',
  'https://i.ibb.co/204jJ5L7/pn3.jpg',
  'https://i.ibb.co/23KpR1pL/pn4.jpg'
];

const HomePage = () => {
  const { state } = useAppStore();
  const [sliderIdx, setSliderIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  
  const games = state?.games || [];
  const liveGames = games.filter(g => g.status === 'live');

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hero background slide logic: 5 seconds per background
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDE_IMAGES.length);
    }, 5000);
    return () => clearInterval(heroTimer);
  }, []);

  // Festival Crew auto-slide logic: 2 seconds per image
  useEffect(() => {
    const sliderTimer = setInterval(() => {
      setSliderIdx((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 2000);
    return () => clearInterval(sliderTimer);
  }, []);

  const isMobile = windowWidth < 768;

  const getSliderTransform = () => {
    const itemWidth = isMobile ? 80 : 25; // Item width in vw
    const gap = isMobile ? 1 : 2; // Gap in rem
    return `translateX(calc(50vw - (${sliderIdx} * (${itemWidth}vw + ${gap}rem)) - (${itemWidth / 2}vw + ${gap / 2}rem)))`;
  };

  return (
    <div className="bg-[#fcfcfc] pb-20">
      {state.broadcast && (
        <div className="bg-yellow-400 py-3 px-4 flex items-center justify-center gap-4 animate-fade overflow-hidden shadow-lg z-20 relative border-b border-black/5">
          <Megaphone size={18} className="text-[#1a1a1a] animate-bounce shrink-0" />
          <p className="text-[#1a1a1a] font-black text-[10px] md:text-xs uppercase tracking-widest italic truncate">
            ANNOUNCEMENT: {state.broadcast}
          </p>
        </div>
      )}

      {/* Dynamic Hero Section with Sliding Background */}
      <section className="relative h-[85vh] md:h-[95vh] flex items-center justify-center overflow-hidden">
        {HERO_SLIDE_IMAGES.map((img, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[2000ms] scale-110
              ${idx === heroIdx ? 'opacity-100' : 'opacity-0'}`}
            style={{ 
              backgroundImage: `url("${img}")`, 
              filter: 'blur(3px) brightness(0.65)'
            }} 
          />
        ))}
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0d0d0d]/95 z-[1]" />
        
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <div className="mb-6 md:mb-8 animate-fade" style={{ animationDelay: '0.2s' }}>
             <span className="bg-orange-600 text-white px-6 md:px-8 py-2.5 md:py-3.5 rounded-full font-black text-[9px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] uppercase italic border-2 border-white/20 shadow-2xl animate-pulse">
               Jakkampatti Pongal Festival 2026
             </span>
          </div>
          
          <h3 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-black text-white mb-2 md:mb-4 tracking-tighter italic uppercase leading-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] animate-fade" style={{ animationDelay: '0.4s' }}>
            Happy Pongal
          </h3>
          
          <h4 className="text-lg sm:text-2xl md:text-4xl text-orange-400 font-black tracking-tight mb-8 md:mb-12 uppercase italic tracking-[0.2em] md:tracking-[0.4em] opacity-90 animate-fade" style={{ animationDelay: '0.6s' }}>
            Welcome to all
          </h4>
          
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-6 animate-fade" style={{ animationDelay: '0.8s' }}>
            <Link to="/games" className="group px-8 md:px-14 py-4 md:py-7 bg-white text-[#1a1a1a] rounded-full md:rounded-[3rem] font-black text-sm md:text-xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-4 border-b-4 border-gray-200">
              VIEW GAME LIST <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link to="/register" className="px-8 md:px-14 py-4 md:py-7 bg-orange-600 text-white rounded-full md:rounded-[3rem] font-black text-sm md:text-xl hover:scale-105 transition-all shadow-2xl shadow-orange-600/50 glow-btn italic uppercase tracking-tighter border-2 border-orange-400/30">
              JOIN NOW
            </Link>
          </div>
        </div>
      </section>

      {/* Auto-Slide Image Gallery Section */}
      <section className="py-24 bg-white overflow-hidden relative border-y border-gray-100">
        <div className="max-w-7xl mx-auto mb-16 px-6">
           <div className="flex items-center gap-3 mb-2">
             <div className="h-2 w-20 bg-orange-600 rounded-full"></div>
             <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-[#1a1a1a]">Festival Crew</h2>
           </div>
           <p className="text-gray-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.4em]">team</p>
        </div>
        
        <div 
          className="flex transition-transform duration-[1200ms] cubic-bezier(0.23, 1, 0.32, 1)" 
          style={{ transform: getSliderTransform() }}
        >
          {SLIDER_IMAGES.map((img, idx) => (
            <div 
              key={idx} 
              className={`flex-shrink-0 mx-2 md:mx-4 rounded-[3.5rem] md:rounded-[4.5rem] overflow-hidden group relative transition-all duration-[1200ms] aspect-[4/5] fire-shadow border-none
                ${isMobile ? 'w-[80vw]' : 'w-[25vw]'} 
                ${idx === sliderIdx ? 'scale-100 z-20 opacity-100 shadow-[0_40px_100px_-20px_rgba(234,88,12,0.4)]' : 'scale-90 opacity-40 grayscale blur-[6px]'}`}
            >
              <div className="smoke-particle" />
              <img src={img} alt="Team Member" className="w-full h-full object-cover transition-all duration-[1500ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0 flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-all transform translate-y-12 group-hover:translate-y-0 duration-500">
                <div className="bg-orange-600/20 backdrop-blur-xl border border-orange-500/30 p-5 rounded-[2rem] inline-block w-fit shadow-2xl">
                   <p className="text-orange-400 font-black text-[10px] uppercase tracking-[0.3em] mb-1">JAKKAMPATTI UNIT</p>
                   <p className="text-white font-black text-2xl italic uppercase tracking-tighter">Crew Member</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Scores Section */}
      <section className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none mb-4">
                LIVE <span className="text-orange-600">ARENA</span><br/>SCOREBOARD
              </h2>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-[0.4em]">Real-time Sync • Jakkampatti Village</p>
            </div>
            <div className="bg-orange-600/10 border border-orange-600/30 p-6 rounded-[2rem] flex items-center gap-6 backdrop-blur-xl">
               <Radio size={40} className="text-orange-500 animate-pulse" />
               <div className="text-white">
                  <p className="text-2xl font-black italic tracking-tighter">{liveGames.length}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-orange-400">Active Matches</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {liveGames.map(game => (
              <div key={game.id} className="glass-dark rounded-[3rem] p-8 md:p-12 flex flex-col relative group border border-white/5 shadow-3xl hover:border-orange-500/30">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-5xl group-hover:scale-125 transition-transform duration-500 border border-white/10">
                      {game.emoji}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">{game.nameTa}</h3>
                      <p className="text-orange-500 font-black text-[9px] uppercase tracking-[0.2em] mt-1">{game.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-red-600 text-white px-4 py-1.5 rounded-full font-black text-[9px] animate-pulse shadow-lg shadow-red-600/20">LIVE</div>
                </div>

                <div className="flex-1 space-y-10">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-black text-gray-400 uppercase italic tracking-tighter truncate max-w-[150px]">{game.team1Name || 'P1'}</p>
                    <p className="text-6xl md:text-8xl font-black text-orange-500 italic score-font drop-shadow-[0_0_20px_rgba(234,88,12,0.4)]">{game.team1Score ?? 0}</p>
                  </div>
                  <div className="h-px w-full bg-white/5" />
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-black text-gray-400 uppercase italic tracking-tighter truncate max-w-[150px]">{game.team2Name || 'P2'}</p>
                    <p className="text-6xl md:text-8xl font-black text-white italic score-font drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">{game.team2Score ?? 0}</p>
                  </div>
                </div>

                <div className="mt-12 flex items-center justify-between pt-8 border-t border-white/5 text-gray-500 font-black text-[10px] uppercase tracking-widest italic">
                  <div className="flex items-center gap-2"><Clock size={14} /> {game.time}</div>
                  <div className="flex items-center gap-2"><MapPin size={14} /> {game.venue}</div>
                </div>
              </div>
            ))}
            {liveGames.length === 0 && (
              <div className="col-span-full py-40 text-center border-4 border-dashed border-white/5 rounded-[4rem] animate-fade">
                <Trophy size={100} className="mx-auto text-white/5 mb-8" />
                <h3 className="text-2xl font-black text-white/10 uppercase italic tracking-tighter">Waiting for games to go live</h3>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
