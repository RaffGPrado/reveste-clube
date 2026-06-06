import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

// --- Interfaces ---
export interface Item {
  id: number;
  image: string;
  title: string;
  brand?: string;
  size: string;
  credits: number;
  owner: string;
  ownerEmail: string;
  rating: number;
  condition: string;
  category: string;
  liked: boolean;
  status: 'Disponível' | 'Trocada' | 'Pendente';
}

interface UserStats {
  name: string;
  email: string;
  location: string;
  avatar: string;
  credits: number;
  donations: number;
  trades: number;
  rating: number;
  level: string;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface Message {
  id: number;
  text: string;
  sender: 'me' | 'other';
  time: string;
}

export interface Chat {
  id: number;
  userName: string;
  userAvatar: string;
  lastMessage: string;
  time: string;
  unread?: number;
  messages: Message[];
}

export interface Evaluation {
  id: number;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

interface AppContextType {
  items: Item[];
  userStats: UserStats;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  toasts: Toast[];
  chats: Chat[];
  evaluations: Evaluation[];
  toggleLike: (id: number) => void;
  tradeItem: (id: number) => boolean;
  addDonation: (item: Partial<Item>) => void;
  sendChatMessage: (chatId: number, text: string) => void;
  markChatAsRead: (chatId: number) => void;
  submitEvaluation: (evaluation: Omit<Evaluation, 'id' | 'date'>) => void;
  login: (email: string) => boolean;
  signup: (userData: { name: string; email: string; location: string }) => void;
  setAvatar: (avatarUrl: string) => void;
  changePlan: (plan: string) => void;
  completeOnboarding: () => void;
  logout: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: number) => void;
}

// --- Context & Initial Data ---
const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_ITEMS: Item[] = [
  { id: 1, image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg', title: 'Blusa Vintage', brand: 'Zara', size: 'M', credits: 45, owner: 'Ana Silva', ownerEmail: 'ana@example.com', rating: 4.8, condition: 'Excelente', category: 'blusas', liked: false, status: 'Disponível' },
  { id: 2, image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg', title: 'Jaqueta Jeans', brand: "Levi's", size: 'G', credits: 60, owner: 'Maria Santos', ownerEmail: 'maria@example.com', rating: 5.0, condition: 'Nova', category: 'blusas', liked: true, status: 'Disponível' },
  { id: 3, image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg', title: 'Vestido Floral', brand: 'H&M', size: 'P', credits: 55, owner: 'Julia Costa', ownerEmail: 'julia@example.com', rating: 4.9, condition: 'Muito bom', category: 'vestidos', liked: false, status: 'Disponível' }
];

const INITIAL_CHATS: Chat[] = [
  {
    id: 1,
    userName: 'Ana Silva',
    userAvatar: 'https://i.pravatar.cc/150?u=ana',
    lastMessage: 'A blusa ainda está disponível?',
    time: '14:20',
    unread: 2,
    messages: [
      { id: 1, text: 'Olá! Tudo bem?', sender: 'other', time: '14:15' },
      { id: 2, text: 'Vi que você doou uma blusa vintage linda!', sender: 'other', time: '14:16' },
      { id: 3, text: 'A blusa ainda está disponível?', sender: 'other', time: '14:20' },
    ]
  },
  {
    id: 2,
    userName: 'Julia Costa',
    userAvatar: 'https://i.pravatar.cc/150?u=julia',
    lastMessage: 'Combinado! Te aviso quando postar.',
    time: 'Ontem',
    unread: 0,
    messages: [
      { id: 1, text: 'Oi! Já confirmei a troca da saia.', sender: 'me', time: '10:00' },
      { id: 2, text: 'Combinado! Te aviso quando postar.', sender: 'other', time: '10:30' },
    ]
  }
];

const BUYER_NAMES = ['Fernanda Souza', 'Carla Mendonça', 'Beatriz Lima', 'Roberto Alves', 'Mariana Rocha', 'Gabriel Santos'];

// --- Provider ---
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem('reveste_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [users, setUsers] = useState<Record<string, UserStats>>(() => {
    const saved = localStorage.getItem('reveste_users');
    return saved ? JSON.parse(saved) : {
      'admin@reveste.com': { name: 'Admin User', email: 'admin@reveste.com', location: 'Recife, PE', avatar: 'https://i.pravatar.cc/150?u=admin', credits: 500, donations: 10, trades: 5, rating: 5.0, level: 'Premium' }
    };
  });

  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => localStorage.getItem('reveste_current_user'));
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('reveste_current_user'));
  const [isOnboarded, setIsOnboarded] = useState(() => localStorage.getItem('reveste_onboarded') === 'true');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('reveste_chats');
    return saved ? JSON.parse(saved) : INITIAL_CHATS;
  });
  const [evaluations, setEvaluations] = useState<Evaluation[]>(() => {
    const saved = localStorage.getItem('reveste_evaluations');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('reveste_items', JSON.stringify(items));
    localStorage.setItem('reveste_users', JSON.stringify(users));
    localStorage.setItem('reveste_chats', JSON.stringify(chats));
    localStorage.setItem('reveste_evaluations', JSON.stringify(evaluations));
    localStorage.setItem('reveste_onboarded', isOnboarded.toString());
    if (currentUserEmail) localStorage.setItem('reveste_current_user', currentUserEmail);
    else localStorage.removeItem('reveste_current_user');
  }, [items, users, chats, evaluations, currentUserEmail, isOnboarded]);

  const userStats = currentUserEmail && users[currentUserEmail] 
    ? users[currentUserEmail] 
    : { name: 'Visitante', email: '', location: '', avatar: '', credits: 150, donations: 0, trades: 0, rating: 5.0, level: 'Básico' };

  // --- Logic ---
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const sendChatMessage = (chatId: number, text: string) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        const msg: Message = { id: Date.now(), text, sender: 'me', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        return { ...chat, lastMessage: text, time: 'Agora', messages: [...chat.messages, msg] };
      }
      return chat;
    }));
  };

  const markChatAsRead = (chatId: number) => {
    setChats(prev => prev.map(chat => chat.id === chatId ? { ...chat, unread: 0 } : chat));
  };

  const submitEvaluation = (evalData: Omit<Evaluation, 'id' | 'date'>) => {
    const newEval: Evaluation = {
      ...evalData,
      id: Date.now(),
      date: 'Hoje'
    };
    setEvaluations(prev => [newEval, ...prev]);
    
    // Update user rating based on average
    const allRatings = [newEval.rating, ...evaluations.map(e => e.rating)];
    const newAverage = allRatings.reduce((a, b) => a + b, 0) / allRatings.length;
    
    if (currentUserEmail) {
      setUsers(prev => ({
        ...prev,
        [currentUserEmail]: { ...prev[currentUserEmail], rating: Number(newAverage.toFixed(1)) }
      }));
    }
    showToast('Obrigado pela avaliação!', 'success');
  };

  const signup = (userData: { name: string; email: string; location: string }) => {
    const newUser: UserStats = { ...userData, avatar: '', credits: 150, donations: 0, trades: 0, rating: 5.0, level: 'Básico' };
    setUsers(prev => ({ ...prev, [userData.email]: newUser }));
    setCurrentUserEmail(userData.email);
    setIsAuthenticated(true);
    showToast(`Bem-vinda, ${userData.name}!`, 'success');
  };

  const login = (email: string) => {
    if (users[email]) {
      setCurrentUserEmail(email);
      setIsAuthenticated(true);
      showToast('Login realizado!', 'success');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUserEmail(null);
    showToast('Até logo!', 'info');
  };

  const setAvatar = (avatarUrl: string) => {
    if (currentUserEmail) {
      setUsers(prev => ({ ...prev, [currentUserEmail]: { ...prev[currentUserEmail], avatar: avatarUrl } }));
    }
  };

  const changePlan = (plan: string) => {
    if (currentUserEmail) {
      let bonus = plan === 'Plus' ? 100 : plan === 'Premium' ? 250 : 0;
      setUsers(prev => ({
        ...prev,
        [currentUserEmail]: { ...prev[currentUserEmail], level: plan, credits: prev[currentUserEmail].credits + bonus }
      }));
    }
  };

  const toggleLike = (id: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, liked: !item.liked } : item));
  };

  const tradeItem = (id: number) => {
    const item = items.find(i => i.id === id);
    if (item && userStats.credits >= item.credits && item.status === 'Disponível') {
      const updatedUser = { ...userStats, credits: userStats.credits - item.credits, trades: userStats.trades + 1 };
      if (currentUserEmail) setUsers(prev => ({ ...prev, [currentUserEmail]: updatedUser }));
      setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'Trocada', owner: 'Você', ownerEmail: currentUserEmail || '' } : i));
      return true;
    }
    return false;
  };

  const addDonation = (newItem: Partial<Item>) => {
    const item: Item = {
      id: items.length + 1,
      image: newItem.image || 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
      title: newItem.title || 'Novo Item',
      brand: newItem.brand || 'Marca',
      size: newItem.size || 'M',
      credits: newItem.credits || 30,
      owner: 'Você',
      ownerEmail: currentUserEmail || '',
      rating: 5.0,
      condition: newItem.condition || 'Nova',
      category: newItem.category || 'outros',
      liked: false,
      status: 'Disponível'
    };
    setItems(prev => [item, ...prev]);
    const randomName = BUYER_NAMES[Math.floor(Math.random() * BUYER_NAMES.length)];
    const newChat: Chat = {
      id: Date.now(),
      userName: randomName,
      userAvatar: `https://i.pravatar.cc/150?u=${randomName.replace(' ', '')}`,
      lastMessage: `Olá! Vi sua peça ${item.title} da ${item.brand}. Qual o real estado?`,
      time: 'Agora',
      unread: 1,
      messages: [
        { id: 1, text: `Olá! Vi sua peça "${item.title}" da marca "${item.brand}" (Tam. ${item.size}).`, sender: 'other', time: 'Agora' },
        { id: 2, text: 'Gostaria de saber se o real estado dela é esse mesmo, teria mais fotos?', sender: 'other', time: 'Agora' },
        { id: 3, text: '--- CONVERSA SIMULADA (PROTÓTIPO) ---', sender: 'other', time: 'Agora' },
      ]
    };
    setChats(prev => [newChat, ...prev]);
    const updatedUser = { ...userStats, credits: userStats.credits + item.credits, donations: userStats.donations + 1 };
    if (currentUserEmail) setUsers(prev => ({ ...prev, [currentUserEmail]: updatedUser }));
    showToast('Peça publicada! Alguém já perguntou sobre ela no chat.', 'success');
  };

  return (
    <AppContext.Provider value={{ 
      items, userStats, isAuthenticated, isOnboarded, toasts, chats, evaluations,
      toggleLike, tradeItem, addDonation, login, signup, setAvatar, changePlan, logout, completeOnboarding: () => setIsOnboarded(true),
      showToast, removeToast, sendChatMessage, markChatAsRead, submitEvaluation
    }}>
      {children}
      <div className="fixed top-6 right-6 z-[1000] flex flex-col gap-3">
        {toasts.map(toast => (
          <div key={toast.id} className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border transition-all duration-300 animate-in slide-in-from-right-10 ${toast.type === 'success' ? 'bg-emerald-600 border-emerald-500 text-white' : toast.type === 'error' ? 'bg-red-600 border-red-500 text-white' : 'bg-gray-900 border-gray-800 text-white'}`}>
            {toast.type === 'success' && <CheckCircle className="w-5 h-5" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5" />}
            {toast.type === 'info' && <Info className="w-5 h-5" />}
            <p className="font-bold text-sm">{toast.message}</p>
            <button onClick={() => removeToast(toast.id)} className="ml-2 hover:opacity-70"><X className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
