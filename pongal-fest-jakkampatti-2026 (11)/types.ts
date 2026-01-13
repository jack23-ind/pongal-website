
export type GameStatus = 'upcoming' | 'live' | 'completed';
export type CompetitionType = 'team' | 'individual';

export interface Game {
  id: string;
  name: string;
  nameTa: string; // Tamil Name
  venue: string;
  date: string;
  time: string;
  category: string;
  emoji: string;
  status: GameStatus;
  competitionType: CompetitionType;
  rules: string[];
  isTeamGame: boolean;
  score?: string; // Standard score string
  team1Score?: number; // Numeric score for versus view
  team2Score?: number;
  team1Name?: string;
  team2Name?: string;
  teamNames?: string[]; // Array for dynamic multiple teams
  winner?: string;
  runner?: string;
  thirdPlace?: string;
}

export interface Registration {
  id: string;
  gameId: string;
  playerName: string;
  age: number;
  teamName?: string;
  timestamp: number;
}

export interface Feedback {
  id: string;
  userName: string;
  comment: string;
  rating: number;
  timestamp: number;
}

export interface AppState {
  games: Game[];
  registrations: Registration[];
  feedbacks: Feedback[];
  broadcast?: string; // Admin global announcement
}
