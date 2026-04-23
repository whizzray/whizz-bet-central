export interface User {
  id: string;
  phone: string;
  password?: string;
  name: string;
  isPaid: boolean;
  avatar?: string;
}

export interface Bet {
  id: string;
  title: string;
  odds: string;
  time: string;
  createdAt: number;
  prediction: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
}

export interface AppState {
  users: User[];
  bets: Bet[];
  messages: ChatMessage[];
}