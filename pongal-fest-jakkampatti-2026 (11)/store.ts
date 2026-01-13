
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { createClient } from '@supabase/supabase-js';
import { AppState, Game, Registration, Feedback } from './types.ts';
import { INITIAL_GAMES } from './constants.ts';

const SUPABASE_URL = 'https://fdusskezdqektqpfmbjr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZkdXNza2V6ZHFla3RxcGZtYmpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgyMzM4MDIsImV4cCI6MjA4MzgwOTgwMn0.W7Cqe7NbXc4lDpB5fN8NomkttDBp_-_B2vchz3ADJ3Y';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const DEFAULT_STATE: AppState = {
  games: INITIAL_GAMES,
  registrations: [],
  feedbacks: [],
  broadcast: "Welcome to Jakkampatti Pongal 2026!"
};

interface AppContextType {
  state: AppState;
  isSyncing: boolean;
  isCloudActive: boolean;
  updateGames: (newGames: Game[]) => void;
  addRegistration: (reg: Registration) => void;
  addFeedback: (fb: Feedback) => void;
  setBroadcast: (msg: string) => void;
  forceSync: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isCloudActive, setIsCloudActive] = useState(true);
  const [state, setState] = useState<AppState>(DEFAULT_STATE);

  const fetchAllData = useCallback(async () => {
    setIsSyncing(true);
    try {
      const [
        { data: games },
        { data: registrations },
        { data: feedbacks },
        { data: config }
      ] = await Promise.all([
        supabase.from('games').select('*'),
        supabase.from('registrations').select('*'),
        supabase.from('feedbacks').select('*'),
        supabase.from('app_config').select('*').eq('id', 'global').maybeSingle()
      ]);

      // If cloud is empty, seed it with initial games
      if (!games || games.length === 0) {
        const payload = INITIAL_GAMES.map(g => ({ id: g.id, data: g }));
        await supabase.from('games').upsert(payload);
        setState(prev => ({ ...prev, games: INITIAL_GAMES }));
      } else {
        setState(prev => ({
          ...prev,
          games: games.map(g => g.data as Game),
          registrations: registrations?.map(r => r.data as Registration) || [],
          feedbacks: feedbacks?.map(f => f.data as Feedback) || [],
          broadcast: config?.broadcast || DEFAULT_STATE.broadcast
        }));
      }
      setIsCloudActive(true);
    } catch (e) {
      console.error("Supabase Sync Error:", e);
      setIsCloudActive(false);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();

    // Listen for Realtime changes across the globe
    const channel = supabase
      .channel('live-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'games' }, fetchAllData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'registrations' }, fetchAllData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'feedbacks' }, fetchAllData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'app_config' }, fetchAllData)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchAllData]);

  const updateGames = async (newGames: Game[]) => {
    setState(prev => ({ ...prev, games: newGames }));
    const payload = newGames.map(g => ({ id: g.id, data: g }));
    await supabase.from('games').upsert(payload);
  };

  const addRegistration = async (reg: Registration) => {
    setState(prev => ({ ...prev, registrations: [...prev.registrations, reg] }));
    await supabase.from('registrations').insert({ id: reg.id, data: reg });
  };

  const addFeedback = async (fb: Feedback) => {
    setState(prev => ({ ...prev, feedbacks: [...prev.feedbacks, fb] }));
    await supabase.from('feedbacks').insert({ id: fb.id, data: fb });
  };

  const setBroadcast = async (msg: string) => {
    setState(prev => ({ ...prev, broadcast: msg }));
    await supabase.from('app_config').upsert({ id: 'global', broadcast: msg });
  };

  return React.createElement(
    AppContext.Provider,
    { 
      value: { 
        state, 
        isSyncing, 
        isCloudActive, 
        updateGames, 
        addRegistration, 
        addFeedback, 
        setBroadcast, 
        forceSync: fetchAllData 
      } 
    },
    children
  );
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore must be used within an AppProvider');
  return context;
};
