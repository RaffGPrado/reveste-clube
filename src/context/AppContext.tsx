/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { getAvatarBySeed, CLOTHING_CATALOG_BY_CATEGORY, AVATAR_OPTIONS } from '../data/catalog';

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

export interface Transaction {
  id: number;
  type: 'earned' | 'spent';
  amount: number;
  description: string;
  date: string;
}

export interface UserPreferences {
  preferredSizes: string[];
  preferredCategories: string[];
}

export interface UserStats {
  name: string;
  email: string;
  location: string;
  instagramHandle?: string;
  avatar: string;
  credits: number;
  donations: number;
  trades: number;
  rating: number;
  level: string;
  transactions: Transaction[];
  preferences?: UserPreferences;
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
  currentScreen: string;
  isAvatarSelecting: boolean;
  searchQuery: string;
  toasts: Toast[];
  chats: Chat[];
  evaluations: Evaluation[];
  toggleLike: (id: number) => void;
  tradeItem: (id: number) => boolean;
  addDonation: (item: Partial<Item>) => void;
  sendChatMessage: (chatId: number, text: string) => void;
  markChatAsRead: (chatId: number) => void;
  submitEvaluation: (evaluation: Omit<Evaluation, 'id' | 'date'>) => void;
  updateUserStats: (stats: Partial<UserStats>) => void;
  login: (email: string) => boolean;
  signup: (userData: { name: string; email: string; location: string; instagramHandle?: string; preferences?: UserPreferences }) => void;
  setAvatar: (avatarUrl: string) => void;
  changePlan: (plan: string) => void;
  removePlan: () => void;
  completeOnboarding: () => void;
  setCurrentScreen: (screen: string) => void;
  setIsAvatarSelecting: (selecting: boolean) => void;
  setSearchQuery: (query: string) => void;
  logout: () => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: number) => void;
}

// --- Context & Initial Data ---
const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_ITEMS: Item[] = [
  { id: 1, image: CLOTHING_CATALOG_BY_CATEGORY.blusas[0].url, title: 'Camisa Verde Oliva', brand: 'Zara', size: 'M', credits: 45, owner: 'Ana Silva', ownerEmail: 'ana@example.com', rating: 4.8, condition: 'Excelente', category: 'blusas', liked: false, status: 'Disponível' },
  { id: 2, image: CLOTHING_CATALOG_BY_CATEGORY.blusas[2].url, title: 'Jaqueta Jeans', brand: "Levi's", size: 'G', credits: 60, owner: 'Mateus Rocha', ownerEmail: 'mateus@example.com', rating: 5.0, condition: 'Nova', category: 'blusas', liked: true, status: 'Disponível' },
  { id: 3, image: CLOTHING_CATALOG_BY_CATEGORY.vestidos[0].url, title: 'Vestido Mostarda com Bolso', brand: 'H&M', size: 'P', credits: 55, owner: 'Julia Costa', ownerEmail: 'julia@example.com', rating: 4.9, condition: 'Muito bom', category: 'vestidos', liked: false, status: 'Disponível' },
  { id: 4, image: CLOTHING_CATALOG_BY_CATEGORY.calcas[0].url, title: 'Calça Jeans Clássica', brand: 'Renner', size: 'M', credits: 50, owner: 'Lucas Mendes', ownerEmail: 'lucas@example.com', rating: 4.9, condition: 'Excelente', category: 'calcas', liked: false, status: 'Disponível' },
  { id: 5, image: CLOTHING_CATALOG_BY_CATEGORY.acessorios[0].url, title: 'Bolsa Tiracolo Couro', brand: 'Arezzo', size: 'Único', credits: 40, owner: 'Fernanda Souza', ownerEmail: 'fernanda@example.com', rating: 5.0, condition: 'Nova', category: 'acessorios', liked: false, status: 'Disponível' },
  { id: 6, image: CLOTHING_CATALOG_BY_CATEGORY.blusas[1].url, title: 'Suéter Tricô Listrado', brand: 'Amaro', size: 'M', credits: 48, owner: 'Roberto Alves', ownerEmail: 'roberto@example.com', rating: 4.7, condition: 'Excelente', category: 'blusas', liked: false, status: 'Disponível' },
];

const INITIAL_CHATS: Chat[] = [];

const BUYER_NAMES = ['Fernanda Souza', 'Carla Mendonça', 'Beatriz Lima', 'Roberto Alves', 'Mariana Rocha', 'Gabriel Santos', 'Mateus Rocha', 'Lucas Mendes'];

function sanitizeLegacyAvatar(avatarUrl: string, seedName: string): string {
  if (!avatarUrl) return '';
  if (avatarUrl.includes('pravatar.cc') || avatarUrl.includes('pexels.com')) {
    return getAvatarBySeed(seedName);
  }
  if (avatarUrl.startsWith('data:image/svg+xml') && !AVATAR_OPTIONS.some(a => a.url === avatarUrl)) {
    const decoded = decodeURIComponent(avatarUrl);
    const matched = AVATAR_OPTIONS.find(a => {
      const bgMatch = decodeURIComponent(a.url).match(/rect width="200" height="200" rx="40" fill="(#[0-9A-Fa-f]{6})"/);
      return bgMatch && decoded.includes(`fill="${bgMatch[1]}"`);
    });
    return matched ? matched.url : getAvatarBySeed(seedName);
  }
  return avatarUrl;
}

// --- Provider ---
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem('reveste_items');
    if (saved) {
      try {
        const parsed: Item[] = JSON.parse(saved);
        const initMap = new Map(INITIAL_ITEMS.map(i => [i.id, i]));
        // Sincroniza os itens padrão (1..6) garantindo títulos e fotos atualizadas
        const updated = parsed.map(item => {
          const initItem = initMap.get(item.id);
          if (initItem) {
            return {
              ...initItem,
              owner: item.owner === 'Você' ? 'Você' : initItem.owner,
              ownerEmail: item.owner === 'Você' ? item.ownerEmail : initItem.ownerEmail,
              liked: item.liked,
              status: item.status,
            };
          }
          if (item.title.toLowerCase().includes('vintage') || item.image.includes('996329')) {
            return {
              ...item,
              title: 'Camisa Verde Oliva',
              image: CLOTHING_CATALOG_BY_CATEGORY.blusas[0].url,
            };
          }
          if (item.title.toLowerCase().includes('floral')) {
            return {
              ...item,
              title: 'Vestido Mostarda com Bolso',
              image: CLOTHING_CATALOG_BY_CATEGORY.vestidos[0].url,
            };
          }
          return item;
        });
        const existingIds = new Set(updated.map(i => i.id));
        for (const initItem of INITIAL_ITEMS) {
          if (!existingIds.has(initItem.id)) {
            updated.push(initItem);
          }
        }
        return updated;
      } catch {
        return INITIAL_ITEMS;
      }
    }
    return INITIAL_ITEMS;
  });

  const [users, setUsers] = useState<Record<string, UserStats>>(() => {
    const saved = localStorage.getItem('reveste_users');
    if (saved) {
      try {
        const parsed: Record<string, UserStats> = JSON.parse(saved);
        const migrated: Record<string, UserStats> = {};
        for (const [email, u] of Object.entries(parsed)) {
          migrated[email] = {
            ...u,
            avatar: sanitizeLegacyAvatar(u.avatar, u.name || email),
          };
        }
        return migrated;
      } catch {
        // fallback below
      }
    }
    return {
      'admin@reveste.com': { 
        name: 'Admin User', 
        email: 'admin@reveste.com', 
        location: 'Recife, PE', 
        instagramHandle: 'reveste.clube',
        avatar: getAvatarBySeed('Admin User'), 
        credits: 0, 
        donations: 0, 
        trades: 0, 
        rating: 5.0, 
        level: 'Nenhum',
        transactions: [],
        preferences: {
          preferredSizes: ['M'],
          preferredCategories: ['blusas', 'calcas']
        }
      }
    };
  });

  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(() => localStorage.getItem('reveste_current_user'));
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('reveste_current_user'));
  const [isOnboarded, setIsOnboarded] = useState(() => localStorage.getItem('reveste_onboarded') === 'true');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isAvatarSelecting, setIsAvatarSelecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('reveste_chats');
    if (saved) {
      try {
        const parsed: Chat[] = JSON.parse(saved);
        return parsed.map(c => ({
          ...c,
          userAvatar: getAvatarBySeed(c.userName),
        }));
      } catch {
        return INITIAL_CHATS;
      }
    }
    return INITIAL_CHATS;
  });
  const [evaluations, setEvaluations] = useState<Evaluation[]>(() => {
    const saved = localStorage.getItem('reveste_evaluations');
    if (saved) {
      try {
        const parsed: Evaluation[] = JSON.parse(saved);
        return parsed.map(ev => ({
          ...ev,
          userAvatar: getAvatarBySeed(ev.userName),
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('reveste_items', JSON.stringify(items));
      localStorage.setItem('reveste_users', JSON.stringify(users));
      localStorage.setItem('reveste_chats', JSON.stringify(chats));
      localStorage.setItem('reveste_evaluations', JSON.stringify(evaluations));
      localStorage.setItem('reveste_onboarded', isOnboarded.toString());
      if (currentUserEmail) localStorage.setItem('reveste_current_user', currentUserEmail);
      else localStorage.removeItem('reveste_current_user');
    } catch {
      console.warn('Limite de armazenamento do navegador atingido ao salvar dados.');
    }
  }, [items, users, chats, evaluations, currentUserEmail, isOnboarded]);

  const userStats = currentUserEmail && users[currentUserEmail] 
    ? users[currentUserEmail] 
    : { name: 'Visitante', email: '', location: '', instagramHandle: '', avatar: '', credits: 0, donations: 0, trades: 0, rating: 5.0, level: 'Nenhum', transactions: [], preferences: { preferredSizes: ['M'], preferredCategories: ['blusas'] } };

  // --- Logic ---
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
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

  const updateUserStats = (newStats: Partial<UserStats>) => {
    if (currentUserEmail && users[currentUserEmail]) {
      setUsers(prev => ({
        ...prev,
        [currentUserEmail]: { ...prev[currentUserEmail], ...newStats }
      }));
      showToast('Perfil atualizado!', 'success');
    }
  };

  const submitEvaluation = (evalData: Omit<Evaluation, 'id' | 'date'>) => {
    const evaluationId = Date.now();
    const newEval: Evaluation = {
      ...evalData,
      id: evaluationId,
      date: 'Hoje'
    };
    setEvaluations(prev => [newEval, ...prev]);
    
    if (currentUserEmail) {
      setUsers(prev => {
        const user = prev[currentUserEmail];
        const allRatings = [newEval.rating, ...evaluations.map(e => e.rating)];
        const newAverage = allRatings.reduce((a, b) => a + b, 0) / allRatings.length;
        return {
          ...prev,
          [currentUserEmail]: { ...user, rating: Number(newAverage.toFixed(1)) }
        };
      });
    }
    showToast('Obrigado pela avaliação!', 'success');
  };

  const signup = (userData: { name: string; email: string; location: string; instagramHandle?: string; preferences?: UserPreferences }) => {
    const newUser: UserStats = { 
      ...userData, 
      instagramHandle: userData.instagramHandle || '',
      avatar: '', 
      credits: 0, 
      donations: 0, 
      trades: 0, 
      rating: 5.0, 
      level: 'Nenhum',
      transactions: [],
      preferences: userData.preferences || { preferredSizes: ['M'], preferredCategories: ['blusas'] }
    };
    setUsers(prev => ({ ...prev, [userData.email]: newUser }));
    setCurrentUserEmail(userData.email);
    setIsAuthenticated(true);
    showToast(`Bem-vinda(o), ${userData.name}!`, 'success');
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

  const removePlan = () => {
    if (currentUserEmail) {
      setUsers(prev => {
        const currentUser = prev[currentUserEmail];
        if (!currentUser) return prev;
        return {
          ...prev,
          [currentUserEmail]: {
            ...currentUser,
            level: 'Nenhum'
          }
        };
      });
      showToast('Plano removido com sucesso! Você agora está sem plano.', 'info');
    }
  };

  const changePlan = (plan: string) => {
    if (currentUserEmail) {
      if (!plan || plan === 'Nenhum' || plan === 'Sem plano') {
        removePlan();
        return;
      }
      const bonus = plan === 'Básico' ? 50 
        : (plan === 'Intermediário' || plan === 'Plus') ? 120 
        : plan === 'Premium' ? 250 
        : (plan === 'Fit' || plan === 'Maternidade' || plan === 'Transição') ? 180 
        : 0;
      const newTransaction: Transaction = {
        id: Date.now(),
        type: 'earned',
        amount: bonus,
        description: `Assinatura Plano ${plan}`,
        date: 'Hoje'
      };
      setUsers(prev => ({
        ...prev,
        [currentUserEmail]: { 
          ...prev[currentUserEmail], 
          level: plan, 
          credits: prev[currentUserEmail].credits + bonus,
          transactions: [newTransaction, ...prev[currentUserEmail].transactions]
        }
      }));
    }
  };

  const toggleLike = (id: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, liked: !item.liked } : item));
  };

  const tradeItem = (id: number) => {
    const item = items.find(i => i.id === id);
    if (item && userStats.credits >= item.credits && item.status === 'Disponível') {
      const newTransaction: Transaction = {
        id: Date.now(),
        type: 'spent',
        amount: item.credits,
        description: `Troca: ${item.title}`,
        date: 'Hoje'
      };
      const updatedUser = { 
        ...userStats, 
        credits: userStats.credits - item.credits, 
        trades: userStats.trades + 1,
        transactions: [newTransaction, ...userStats.transactions]
      };
      if (currentUserEmail) setUsers(prev => ({ ...prev, [currentUserEmail]: updatedUser }));
      setItems(prev => prev.map(i => i.id === id ? { ...i, status: 'Trocada', owner: 'Você', ownerEmail: currentUserEmail || '' } : i));
      return true;
    }
    return false;
  };

  const addDonation = (newItem: Partial<Item>) => {
    const selectedCategory = newItem.category || 'blusas';
    const categoryDefaultImage =
      CLOTHING_CATALOG_BY_CATEGORY[selectedCategory]?.[0]?.url ||
      CLOTHING_CATALOG_BY_CATEGORY.blusas[0].url;

    const item: Item = {
      id: Date.now(),
      image: newItem.image || categoryDefaultImage,
      title: newItem.title || 'Novo Item',
      brand: newItem.brand || 'Marca',
      size: newItem.size || 'M',
      credits: newItem.credits || 30,
      owner: 'Você',
      ownerEmail: currentUserEmail || '',
      rating: 5.0,
      condition: newItem.condition || 'Nova',
      category: selectedCategory,
      liked: false,
      status: 'Disponível'
    };
    setItems(prev => [item, ...prev]);
    
    const getRandomChat = (_itemId: number, itemTitle: string, itemBrand: string, itemSize: string) => {
      const randomName = BUYER_NAMES[Math.floor(Math.random() * BUYER_NAMES.length)];
      return {
        id: Date.now(),
        userName: randomName,
        userAvatar: getAvatarBySeed(randomName),
        lastMessage: `Olá! Vi sua peça ${itemTitle} da ${itemBrand}. Qual o real estado?`,
        time: 'Agora',
        unread: 1,
        messages: [
          { id: 1, text: `Olá! Vi sua peça "${itemTitle}" da marca "${itemBrand}" (Tam. ${itemSize}).`, sender: 'other' as const, time: 'Agora' },
          { id: 2, text: 'Gostaria de saber se o real estado dela é esse mesmo, teria mais fotos?', sender: 'other' as const, time: 'Agora' },
          { id: 3, text: '--- CONVERSA SIMULADA (PROTÓTIPO) ---', sender: 'other' as const, time: 'Agora' },
        ]
      };
    };

    const newChat = getRandomChat(item.id, item.title, item.brand || 'Marca', item.size);
    setChats(prev => [newChat, ...prev]);
    
    if (currentUserEmail) {
      const newTransaction: Transaction = {
        id: Date.now() + 1,
        type: 'earned',
        amount: item.credits,
        description: `Doação: ${item.title}`,
        date: 'Hoje'
      };
      setUsers(prev => {
        const user = prev[currentUserEmail];
        return {
          ...prev,
          [currentUserEmail]: { 
            ...user, 
            credits: user.credits + item.credits, 
            donations: user.donations + 1,
            transactions: [newTransaction, ...user.transactions]
          }
        };
      });
    }
    showToast('Peça publicada! Alguém já perguntou sobre ela no chat.', 'success');
  };

  return (
    <AppContext.Provider value={{ 
      items, userStats, isAuthenticated, isOnboarded, currentScreen, isAvatarSelecting, searchQuery, toasts, chats, evaluations,
      toggleLike, tradeItem, addDonation, login, signup, setAvatar, changePlan, removePlan, logout, completeOnboarding: () => setIsOnboarded(true),
      setCurrentScreen, setIsAvatarSelecting, setSearchQuery, showToast, removeToast, sendChatMessage, markChatAsRead, submitEvaluation, updateUserStats
    }}>
      {children}
      <div className="fixed top-6 right-6 z-[1000] flex flex-col gap-3">
        {toasts.map(toast => (
          <div key={toast.id} className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border transition-all duration-300 animate-in slide-in-from-right-10 ${toast.type === 'success' ? 'bg-olive border-olive text-white' : toast.type === 'error' ? 'bg-red-600 border-red-500 text-white' : 'bg-navy border-navy text-white'}`}>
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

