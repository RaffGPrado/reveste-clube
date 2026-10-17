import React from 'react';
import { Home, Search, MessageCircle, User, Coins, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import logo from '../assets/logo.png';

interface NavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, onScreenChange }) => {
  const { logout, chats } = useAppContext();
  const unreadCount = chats.reduce((sum, chat) => sum + (chat.unread || 0), 0);

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'marketplace', label: 'Explorar', icon: Search },
    { id: 'credits', label: 'Meus ReVeste Coins', icon: Coins },
    { id: 'chat', label: 'Mensagens', icon: MessageCircle },
    { id: 'profile', label: 'Meu Perfil', icon: User },
  ];

  return (
    <>
      {/* Sidebar para Desktop (md+) */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 z-50">
        <div className="p-8 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <img src={logo} className="w-auto h-12 object-contain" alt="ReVeste Clube Logo" />
          </div>
        </div>


        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-olive/10 text-olive font-semibold' 
                    : 'text-graphite/80 hover:bg-olive/5 hover:text-olive'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-olive' : 'text-graphite/60'}`} />
                <span>{item.label}</span>
                {item.id === 'chat' && unreadCount > 0 && (
                  <span className="ml-auto bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={logout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-graphite/80 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Bottom Nav para Mobile (até md) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex justify-around items-center z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={`relative flex flex-col items-center p-2 rounded-xl transition-colors ${
                isActive 
                  ? 'text-olive' 
                  : 'text-graphite/80'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
              {item.id === 'chat' && unreadCount > 0 && (
                <div className="absolute top-2 translate-x-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Navigation;
