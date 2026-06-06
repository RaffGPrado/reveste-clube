import React from 'react';
import { Home, Search, MessageCircle, User, Coins, LogOut } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import logo from '../assets/logo.png';

interface NavigationProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, onScreenChange }) => {
  const { logout } = useAppContext();
  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'marketplace', label: 'Explorar', icon: Search },
    { id: 'credits', label: 'Meus Créditos', icon: Coins },
    { id: 'chat', label: 'Mensagens', icon: MessageCircle },
    { id: 'profile', label: 'Meu Perfil', icon: User },
  ];

  return (
    <>
      {/* Sidebar para Desktop (md+) */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 z-50">
        <div className="p-8 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <img src={logo} className="w-auto h-12 object-contain" alt="ReVeSte Logo" />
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
                    ? 'bg-emerald-50 text-emerald-600 font-semibold' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-emerald-500'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-600' : 'text-gray-400'}`} />
                <span>{item.label}</span>
                {item.id === 'chat' && (
                  <span className="ml-auto bg-red-500 w-2 h-2 rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={logout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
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
              className={`flex flex-col items-center p-2 rounded-xl transition-colors ${
                isActive 
                  ? 'text-emerald-600' 
                  : 'text-gray-500'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-[10px] font-medium">{item.label.split(' ')[0]}</span>
              {item.id === 'chat' && (
                <div className="absolute top-2 translate-x-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Navigation;
