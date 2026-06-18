import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeScreen from './components/HomeScreen';
import MarketplaceScreen from './components/MarketplaceScreen';
import CreditsScreen from './components/CreditsScreen';
import ChatScreen from './components/ChatScreen';
import ProfileScreen from './components/ProfileScreen';
import { LoginScreen } from './components/LoginScreen';
import OnboardingScreen from './components/OnboardingScreen';
import AvatarSelectionScreen from './components/AvatarSelectionScreen';
import SplashScreen from './components/SplashScreen';
import { AppProvider, useAppContext } from './context/AppContext';

function AppContent() {
  const { isAuthenticated, isOnboarded, userStats, completeOnboarding, currentScreen, setCurrentScreen, isAvatarSelecting, setIsAvatarSelecting } = useAppContext();
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (isAppLoading) {
    return <SplashScreen />;
  }

  if (!isOnboarded) {
    return <OnboardingScreen onComplete={completeOnboarding} />;
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  // Se logado mas sem avatar, forçar seleção
  if (!userStats.avatar || isAvatarSelecting) {
    return <AvatarSelectionScreen onComplete={() => setIsAvatarSelecting(false)} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'marketplace':
        return <MarketplaceScreen />;
      case 'credits':
        return <CreditsScreen />;
      case 'chat':
        return <ChatScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-offwhite flex flex-col md:flex-row">
      {/* Sidebar para Desktop / BottomNav para Mobile embutido no Navigation */}
      <Navigation 
        currentScreen={currentScreen} 
        onScreenChange={setCurrentScreen} 
      />
      
      {/* Conteúdo Principal */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0 md:pl-64">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {renderScreen()}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
