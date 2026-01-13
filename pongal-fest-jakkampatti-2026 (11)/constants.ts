
import { Game } from './types';

export const ADMIN_CREDENTIALS = [
  { username: 'prem', password: 'prem0000' },
  { username: 'gemini', password: 'gemini18' },
  { username: 'dhileep', password: 'dhileep07' },
  { username: 'naveen', password: 'naveen3333' },
  { username: 'raman', password: 'raman007' }
];

export const INITIAL_GAMES: Game[] = [
  {
    id: '1',
    name: 'Cricket',
    nameTa: 'கிரிக்கெட்',
    venue: 'Main Ground',
    date: '2026-01-15',
    time: '10:00 AM',
    category: 'Main Event',
    emoji: '🏏',
    status: 'live',
    competitionType: 'team',
    isTeamGame: true,
    team1Name: 'Titans',
    team2Name: 'Warriors',
    teamNames: ['Titans', 'Warriors'],
    team1Score: 46,
    team2Score: 38,
    rules: ['10 Overs per side', 'Standard ICC rules apply', 'Proper sports attire mandatory'],
  },
  {
    id: '2',
    name: 'Kabaddi',
    nameTa: 'கபடி',
    venue: 'Ground 2',
    date: '2026-01-15',
    time: '11:30 AM',
    category: 'Main Event',
    emoji: '🤼',
    status: 'live',
    competitionType: 'team',
    isTeamGame: true,
    team1Name: 'Jakkampatti Bulls',
    team2Name: 'Madurai Kings',
    teamNames: ['Jakkampatti Bulls', 'Madurai Kings'],
    team1Score: 22,
    team2Score: 19,
    rules: ['7 players per team', 'Standard mat rules'],
  },
  {
    id: '3',
    name: 'Football',
    nameTa: 'கால்பந்து',
    venue: 'Main Field',
    date: '2026-01-16',
    time: '04:00 PM',
    category: 'Main Event',
    emoji: '⚽',
    status: 'upcoming',
    competitionType: 'team',
    isTeamGame: true,
    teamNames: ['Team A', 'Team B'],
    rules: ['7-a-side format', 'Two 15-minute halves'],
  }
];

export const SLIDER_IMAGES = [
  'https://i.ibb.co/9mXz799C/pn.jpg',
  'https://i.ibb.co/spB65Yxt/file-000000007f04720ba11e9e42c482b6fb.png',
  'https://i.ibb.co/v6bH9fpz/file-00000000d3287206814a11cf0b6295de.png',
  'https://i.ibb.co/m5rZHTtQ/ram.png',
  'https://i.ibb.co/chs6zx5w/suman.png',
  'https://i.ibb.co/Tqg5ZB5L/ajay.png',
  'https://i.ibb.co/Cpc5Ff7b/dilip.png',
  'https://i.ibb.co/d08F8Q6d/prem.png',
  'https://i.ibb.co/2Y8t8Fnb/gemini.jpg',
  'https://i.ibb.co/35bWCKzx/file-00000000107c7209be5969793f72a62d.png',
  'https://i.ibb.co/39StFBkR/mani.png',
  'https://i.ibb.co/m5gTvsHq/santhosh.png',
  'https://i.ibb.co/4Zhwg9Pf/balaji.png',
  'https://i.ibb.co/SDMcnf9b/dinesh.png',
  'https://i.ibb.co/7tp5R1FW/vig.png',
  'https://i.ibb.co/r2Ngdt11/sudha.png',
  'https://i.ibb.co/7dBgGDZ3/kaamesh.png',
  'https://i.ibb.co/Y96sgVS/kannan.png',
  'https://i.ibb.co/6R0mTRfS/shakes.png',
  'https://i.ibb.co/F47d2PT3/jais.png'
];

export const POPUP_IMAGES = [
  `https://i.ibb.co/twHw28dK/IMG-20260110-WA0084.jpg`, 
  `https://i.ibb.co/0RhCdDVb/IMG-20260110-WA0081.jpg` 
];
