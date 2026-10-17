import React from 'react';
import { Plus, MessageCircle, Star, ArrowRight, Heart, Search } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getAvatarBySeed } from '../data/catalog';

const HomeScreen: React.FC = () => {
  const { items, userStats, chats, searchQuery, setSearchQuery, toggleLike, setCurrentScreen, tradeItem, showToast } = useAppContext();

  const unreadCount = chats.reduce((sum, chat) => sum + (chat.unread || 0), 0);

  // Featured items: available items not owned by "Você", filtered by preferences and searchQuery
  const featuredItems = items
    .filter(item => {
      const isAvailable = item.status === 'Disponível' && item.owner !== 'Você';
      if (!isAvailable) return false;

      // Se desmarcou o tipo de peça no estilo preferido, ela não aparece
      const userPreferredCats = userStats.preferences?.preferredCategories;
      if (userPreferredCats && userPreferredCats.length > 0 && !userPreferredCats.includes(item.category)) {
        return false;
      }

      // Se desmarcou o tamanho de peça no estilo preferido, ela não aparece
      const userPreferredSizes = userStats.preferences?.preferredSizes;
      if (userPreferredSizes && userPreferredSizes.length > 0 && item.size !== 'Único' && !userPreferredSizes.includes(item.size)) {
        return false;
      }

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        (item.brand || '').toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.condition.toLowerCase().includes(q)
      );
    })
    .slice(0, 3);

  const handleTrade = (id: number) => {
    const success = tradeItem(id);
    if (success) {
      showToast('Troca solicitada com sucesso!', 'success');
      setCurrentScreen('chat'); // Redirecionar para o chat para combinar
    } else {
      showToast('ReVeste Coins insuficientes para esta troca.', 'error');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header e Search Barra (Desktop) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-navy">Dashboard</h1>
            {userStats.level && userStats.level !== 'Nenhum' && userStats.level !== 'Sem plano' && (
              <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${userStats.level === 'Premium' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' :
                (userStats.level === 'Intermediário' || userStats.level === 'Plus') ? 'bg-olive/10 text-olive border-olive/20' :
                  'bg-offwhite text-graphite/60 border-gray-200'
                }`}>
                Membro {userStats.level}
              </span>
            )}
          </div>
          <p className="text-graphite">Seja bem-vindo(a), {userStats.name.split(' ')[0]}! </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (searchQuery.trim()) setCurrentScreen('marketplace');
          }}
          className="relative flex-1 md:max-w-md"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/50 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="O que você está procurando hoje?"
            className="w-full pl-12 pr-6 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-olive focus:outline-none transition-all shadow-sm"
          />
        </form>
      </div>

      {/* Grid de Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-olive rounded-3xl p-6 text-white shadow-lg shadow-olive/20 flex justify-between items-center relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-white/80 text-sm font-medium mb-1">Seu Saldo</p>
            <h3 className="text-3xl font-bold">{userStats.credits} ReVeste Coins</h3>
            <button 
              onClick={() => setCurrentScreen('credits')}
              className="mt-4 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm transition-colors flex items-center space-x-2">
              <span>Recarregar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-24 h-24 bg-white/10 rounded-full absolute -right-6 -bottom-6 group-hover:scale-110 transition-transform duration-500" />
        </div>

        <div
          onClick={() => setCurrentScreen('profile')}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center space-x-4 cursor-pointer hover:border-olive/30 transition-colors"
        >
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
            <Plus className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-graphite text-sm">Peças Doadas</p>
            <h3 className="text-xl font-bold text-navy">{userStats.donations} Itens</h3>
          </div>
        </div>

        <div
          onClick={() => setCurrentScreen('chat')}
          className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center space-x-4 cursor-pointer hover:border-olive/30 transition-colors"
        >
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center">
            <MessageCircle className="text-purple-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-graphite text-sm">Mensagens</p>
            <h3 className="text-xl font-bold text-navy">
              {unreadCount} {unreadCount === 1 ? 'Nova' : 'Novas'}
            </h3>
          </div>
        </div>
      </div>

      {/* Seção Principal: Destaques */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-navy">Recomendado para você</h2>
          <button onClick={() => setCurrentScreen('marketplace')}
            className="text-olive font-semibold flex items-center space-x-1 hover:underline">
            <span>Ver Marketplace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="relative aspect-square md:aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleLike(item.id)}
                  className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-graphite/60 hover:text-red-500 transition-colors shadow-sm z-10"
                >
                  <Heart className={`w-5 h-5 ${item.liked ? 'text-red-500 fill-current' : ''}`} />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-olive shadow-sm">
                    {item.credits} ReVeste Coins
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-navy text-lg">{item.title}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold text-navy">{item.rating}</span>
                  </div>
                </div>

                <p className="text-graphite text-sm mb-4">Tamanho {item.size} • {item.condition}</p>

                <div className="flex items-center justify-between pt-4 border-t border-offwhite">
                  <div className="flex items-center space-x-2">
                    <img
                      src={getAvatarBySeed(item.owner)}
                      alt={item.owner}
                      className="w-8 h-8 rounded-full border border-olive/20 object-cover"
                    />
                    <span className="text-sm text-graphite/80">{item.owner}</span>
                  </div>
                  <button 
                    onClick={() => handleTrade(item.id)}
                    className="bg-olive hover:bg-olive/90 text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors">
                    Trocar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;

