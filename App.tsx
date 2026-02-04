import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Layout from './components/Layout';
import Home from './screens/Home';
import UploadScreen from './screens/Upload';
import History from './screens/History';
import Profile from './screens/Profile';
import Notifications from './screens/Notifications';
import Stats from './screens/Stats';
import MyCards from './screens/profile/MyCards';
import Security from './screens/profile/Security';
import { AppScreen, UserProfile, Card, Transaction, AppNotification } from './types';
import { supabaseService } from './services/supabaseService';

const App = () => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.HOME);
  
  // Data State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userData, cardData, txData, notifData] = await Promise.all([
          supabaseService.getUser(),
          supabaseService.getCard(),
          supabaseService.getTransactions(),
          supabaseService.getNotifications()
        ]);
        
        setUser(userData);
        setCard(cardData);
        setTransactions(txData);
        setNotifications(notifData);
      } catch (error) {
        console.error("Failed to load initial data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    // Optimistic update
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
    // API Call
    await supabaseService.markNotificationRead(id);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.HOME:
        return (
          <Home 
            user={user} 
            card={card} 
            transactions={transactions} 
            notifications={notifications}
            loading={loading} 
            onNavigate={setCurrentScreen}
          />
        );
      case AppScreen.SCAN:
        return <UploadScreen transactions={transactions} onBack={() => setCurrentScreen(AppScreen.HOME)} />;
      case AppScreen.HISTORY:
        return <History transactions={transactions} />;
      case AppScreen.PROFILE:
        return <Profile user={user} onNavigate={setCurrentScreen} />;
      case AppScreen.NOTIFICATIONS:
        return (
          <Notifications 
            notifications={notifications} 
            onBack={() => setCurrentScreen(AppScreen.HOME)}
            onMarkAsRead={handleMarkAsRead}
          />
        );
      case AppScreen.STATS:
        return <Stats transactions={transactions} />;
      case AppScreen.PROFILE_CARDS:
        return <MyCards card={card} onBack={() => setCurrentScreen(AppScreen.PROFILE)} />;
      case AppScreen.PROFILE_SECURITY:
        return <Security onBack={() => setCurrentScreen(AppScreen.PROFILE)} />;
      default:
        return <Home user={user} card={card} transactions={transactions} notifications={notifications} loading={loading} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <Layout currentScreen={currentScreen} onNavigate={setCurrentScreen}>
      {renderScreen()}
    </Layout>
  );
};

export default App;