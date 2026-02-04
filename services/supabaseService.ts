import { Card, Transaction, UserProfile, AppNotification } from '../types';

/**
 * NOTE: In a real production environment, we would import createClient from @supabase/supabase-js
 * and initialize it with process.env.SUPABASE_URL and process.env.SUPABASE_KEY.
 * 
 * Since this is a demo environment without those keys, this service 
 * mocks the async responses to simulate the UI behavior perfectly.
 */

// Mock Data
const MOCK_USER: UserProfile = {
  id: 'user-123',
  fullName: 'Alex Morgan',
  department: 'Engineering',
  avatarUrl: 'https://picsum.photos/200'
};

const MOCK_CARD: Card = {
  id: 'card-001',
  last4: '8842',
  balance: 4250.00,
  currency: 'USD',
  status: 'active',
  validThru: '12/28'
};

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', merchantName: 'Starbucks', amount: 12.50, category: 'food', date: new Date().toISOString(), status: 'completed', hasTicket: true },
  { id: 't2', merchantName: 'Uber Business', amount: 24.00, category: 'transport', date: new Date(Date.now() - 86400000).toISOString(), status: 'completed', hasTicket: false },
  { id: 't3', merchantName: 'AWS Services', amount: 120.00, category: 'software', date: new Date(Date.now() - 172800000).toISOString(), status: 'pending', hasTicket: true },
  { id: 't4', merchantName: 'WeWork', amount: 450.00, category: 'office', date: new Date(Date.now() - 259200000).toISOString(), status: 'completed', hasTicket: true },
  { id: 't5', merchantName: 'Delta Airlines', amount: 340.50, category: 'travel', date: new Date(Date.now() - 604800000).toISOString(), status: 'completed', hasTicket: false },
];

const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', title: 'Expense Approved', message: 'Your Starbucks expense for $12.50 has been approved.', date: new Date().toISOString(), isRead: false, type: 'success' },
  { id: 'n2', title: 'Monthly Limit Warning', message: 'You have used 80% of your monthly budget.', date: new Date(Date.now() - 3600000 * 5).toISOString(), isRead: false, type: 'alert' }, // 5 hours ago
  { id: 'n3', title: 'Policy Update', message: 'New travel expense policy is available in the portal.', date: new Date(Date.now() - 86400000 * 2).toISOString(), isRead: true, type: 'info' }, // 2 days ago
  { id: 'n4', title: 'Welcome to Konex', message: 'Your account has been successfully set up.', date: new Date(Date.now() - 86400000 * 10).toISOString(), isRead: true, type: 'info' } // 10 days ago
];

export const supabaseService = {
  // Auth Mocks
  getUser: async (): Promise<UserProfile> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_USER), 500));
  },

  // Card Data
  getCard: async (): Promise<Card> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_CARD), 600));
  },

  // Transactions
  getTransactions: async (): Promise<Transaction[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(MOCK_TRANSACTIONS), 700));
  },

  // Notifications
  getNotifications: async (): Promise<AppNotification[]> => {
    return new Promise((resolve) => setTimeout(() => resolve([...MOCK_NOTIFICATIONS]), 500));
  },

  markNotificationRead: async (id: string): Promise<boolean> => {
    // In real app: UPDATE notifications SET is_read = true WHERE id = id
    console.log(`Marking notification ${id} as read`);
    return new Promise((resolve) => setTimeout(() => resolve(true), 300));
  },

  // File Upload (Ticket)
  uploadTicket: async (file: File, transactionId: string): Promise<{ path: string, url: string }> => {
    console.log(`Uploading file ${file.name} for transaction ${transactionId} to Supabase Storage...`);
    
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          path: `receipts/${MOCK_USER.id}/${transactionId}.jpg`,
          url: URL.createObjectURL(file) // Return local blob for preview
        });
      }, 2000);
    });
  },

  // Link ticket to transaction record
  linkTicketToTransaction: async (ticketUrl: string, transactionId: string) => {
    // In real app: UPDATE transactions SET ticket_url = ... WHERE id = ...
    return new Promise((resolve) => setTimeout(() => resolve(true), 500));
  }
};