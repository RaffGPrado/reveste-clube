import React, { useState } from 'react';
import { Filter, Search, Heart, Star, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { getAvatarBySeed } from '../data/catalog';

const MarketplaceScreen: React.FC = () => {
  const { items, toggleLike, tradeItem, userStats, searchQuery, setSearchQuery, showToast, submitEvaluation } = useAppContext();
  const [selectedFilter, setSelectedFilter] = useState('todos');
  
  const [evaluatingItem, setEvaluatingItem] = useState<{id: number, title: string, owner: string} | null>(null);
  const [evalRating, setEvalRating] = useState(5);
  const [evalComment, setEvalComment] = useState('');

  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'meu-estilo', label: '✨ Meu Estilo' },
    { id: 'blusas', label: 'Blusas' },
    { id: 'calcas', label: 'Calças' },
    { id: 'vestidos', label: 'Vestidos' },
    { id: 'acessorios', label: 'Acessórios' }
  ];

  const filteredItems = items.filter(item => {
    const userPreferredSizes = userStats.preferences?.preferredSizes;
    const userPreferredCats = userStats.preferences?.preferredCategories;
    const isOwner = item.owner === 'Você';

    // Regra: se o usuário desmarcou o tipo de peça, ela NÃO aparece, a menos que ele seja o próprio dono da roupa
    const categoryMatches = !userPreferredCats || userPreferredCats.length === 0 || userPreferredCats.includes(item.category) || isOwner;
    if (!categoryMatches) return false;

    // Regra: se o usuário desmarcou o tamanho de peça, ela NÃO aparece, a menos que ele seja o próprio dono da roupa
    const sizeMatches = !userPreferredSizes || userPreferredSizes.length === 0 || item.size === 'Único' || userPreferredSizes.includes(item.size) || isOwner;
    if (!sizeMatches) return false;

    // Filtro por abas
    const matchesFilter = selectedFilter === 'todos' || selectedFilter === 'meu-estilo'
      ? true
      : item.category === selectedFilter;

    const isAvailable = item.status === 'Disponível';
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.brand || '').toLowerCase().includes(q) ||
      item.condition.toLowerCase().includes(q) ||
      item.size.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);

    return matchesFilter && isAvailable && matchesSearch;
  });

  const handleTrade = (id: number, title: string, owner: string) => {
    const success = tradeItem(id);
    if (success) {
      showToast(`Sucesso! Você adquiriu: ${title}.`, 'success');
      setEvaluatingItem({ id, title, owner });
    } else {
      showToast('Ops! Saldo de ReVeste Coins insuficiente.', 'error');
    }
  };

  const handleFinishEval = () => {
    if (evaluatingItem) {
      submitEvaluation({
        userName: evaluatingItem.owner,
        userAvatar: getAvatarBySeed(evaluatingItem.owner),
        rating: evalRating,
        comment: evalComment || 'Troca excelente!'
      });
      setEvaluatingItem(null);
      setEvalComment('');
      setEvalRating(5);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center justify-between md:justify-start gap-4">
            <h1 className="text-3xl font-bold text-navy">Marketplace</h1>
            <div className="bg-olive/10 px-4 py-2 rounded-2xl border border-olive/20">
              <span className="text-xs text-olive font-bold uppercase tracking-wider block">Seu Saldo</span>
              <span className="text-lg font-black text-olive">{userStats.credits} ReVeste Coins</span>
            </div>
          </div>
          
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por marca, tipo, tamanho..."
              className="w-full pl-10 pr-4 py-3 bg-offwhite border-none rounded-2xl focus:ring-2 focus:ring-olive focus:outline-none transition-all"
            />
          </div>

          <button
            onClick={() => {
              setSelectedFilter('todos');
              setSearchQuery('');
            }}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-navy text-white rounded-2xl hover:bg-navy/90 transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span className="font-semibold">Limpar Filtros</span>
          </button>
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-olive text-white shadow-md shadow-olive/20'
                  : 'bg-offwhite text-graphite/80 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
            {/* Image Wrapper */}
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <button 
                onClick={() => toggleLike(item.id)}
                className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-graphite/60 hover:text-red-500 transition-colors shadow-lg z-10"
              >
                <Heart className={`w-5 h-5 ${item.liked ? 'text-red-500 fill-current' : ''}`} />
              </button>
              
              <div className="absolute top-4 left-4 flex gap-1.5 items-center">
                <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-full ${
                  item.condition === 'Nova' ? 'bg-olive text-white' :
                  item.condition === 'Excelente' ? 'bg-navy text-white' :
                  'bg-yellow-500 text-white'
                }`}>
                  {item.condition}
                </span>
                {item.owner === 'Você' && (
                  <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full bg-olive text-white shadow-sm border border-white/20">
                    Sua Peça
                  </span>
                )}
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                {item.owner === 'Você' ? (
                  <div className="w-full bg-white/95 text-navy py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-md">
                    <span>Sua peça no clube</span>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleTrade(item.id, item.title, item.owner)}
                    className="w-full bg-olive text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-olive/90 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Trocar Agora</span>
                  </button>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-navy leading-tight group-hover:text-olive transition-colors">{item.title}</h3>
                  <p className="text-xs text-graphite font-medium">{item.brand} • Tam. {item.size}</p>
                </div>
                <div className="flex items-center space-x-1 bg-offwhite px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs font-bold text-navy">{item.rating}</span>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-graphite/60 font-medium">Valor de troca</span>
                  <span className="text-lg font-black text-olive leading-none">{item.credits} ReVeste Coins</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={getAvatarBySeed(item.owner)} alt={item.owner} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <ShoppingBag className="w-16 h-16 text-offwhite mx-auto mb-4" />
          <h3 className="text-xl font-bold text-graphite/60">Nenhum tesouro encontrado aqui...</h3>
          <p className="text-graphite/60">Tente mudar o filtro ou voltar mais tarde!</p>
        </div>
      )}

      {/* Pagination / Load More */}
      <div className="flex justify-center pt-8">
        <button className="px-8 py-4 bg-white border-2 border-olive text-olive rounded-2xl font-black hover:bg-olive hover:text-white transition-all duration-300 shadow-lg shadow-olive/20">
          Carregar mais tesouros
        </button>
      </div>

      {/* Evaluation Modal */}
      {evaluatingItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 space-y-8 animate-in zoom-in duration-300">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-olive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-10 h-10 text-olive fill-current" />
              </div>
              <h2 className="text-2xl font-black text-navy">Avalie sua troca!</h2>
              <p className="text-graphite font-medium">Como foi sua experiência com <b>{evaluatingItem.owner}</b> ao adquirir a peça <b>{evaluatingItem.title}</b>?</p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star} 
                    onClick={() => setEvalRating(star)}
                    className="transition-transform active:scale-90"
                  >
                    <Star className={`w-10 h-10 ${star <= evalRating ? 'text-yellow-400 fill-current' : 'text-offwhite'}`} />
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Comentário (Opcional)</label>
                <textarea
                  placeholder="Conte-nos o que achou..."
                  className="w-full px-5 py-4 bg-offwhite border-none rounded-2xl focus:ring-2 focus:ring-olive transition-all font-medium h-32 resize-none"
                  value={evalComment}
                  onChange={e => setEvalComment(e.target.value)}
                />
              </div>

              <button
                onClick={handleFinishEval}
                className="w-full bg-olive text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-olive/20 hover:bg-olive/90 transition-all"
              >
                ENVIAR AVALIAÇÃO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketplaceScreen;
