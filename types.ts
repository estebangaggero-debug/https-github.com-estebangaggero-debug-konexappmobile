export interface UserProfile {
  id: string;
  fullName: string;
  department: string;
  avatarUrl?: string;
}

export interface Card {
  id: string;
  last4: string;
  balance: number;
  currency: string;
  status: 'active' | 'frozen' | 'cancelled';
  validThru: string;
}

export interface Transaction {
  id: string;
  merchantName: string;
  amount: number;
  category: 'food' | 'travel' | 'software' | 'office' | 'transport';
  date: string;
  status: 'pending' | 'completed';
  hasTicket: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string; // ISO string
  isRead: boolean;
  type: 'info' | 'alert' | 'success';
}

export enum AppScreen {
  HOME = 'HOME',
  HISTORY = 'HISTORY',
  SCAN = 'SCAN',
  PROFILE = 'PROFILE',
  NOTIFICATIONS = 'NOTIFICATIONS',
  STATS = 'STATS',
  PROFILE_CARDS = 'PROFILE_CARDS',
  PROFILE_SECURITY = 'PROFILE_SECURITY'
}