import React from 'react';
import { Search, Plus, Heart, MessageCircle, Star, ArrowRight } from 'lucide-react';

const HomeScreen: React.FC = () => {
  const featuredItems = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
      title: 'Blusa Vintage',
      size: 'M',
      credits: 45,
      owner: 'Ana Silva',
      rating: 4.8,
      condition: 'Excelente'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      title: 'Jaqueta Jeans',
      size: 'G',
      credits: 60,
      owner: 'Maria Santos',
      rating: 5.0,
      condition: 'Nova'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg',
      title: 'Vestido Floral',
      size: 'P',
      credits: 55,
      owner: 'Julia Costa',
      rating: 4.9,
      condition: 'Muito bom'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header e Search Barra (Desktop) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Bem-vinda de volta, Maria! 👋</p>
        </div>
        
        <div className="relative flex-1 md:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="O que você está procurando hoje?"
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Grid de Estatísticas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-100 flex justify-between items-center relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-emerald-100 text-sm font-medium mb-1">Seu Saldo</p>
            <h3 className="text-3xl font-bold">180 Créditos</h3>
            <button className="mt-4 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm transition-colors flex items-center space-x-2">
              <span>Recarregar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-24 h-24 bg-white/10 rounded-full absolute -right-6 -bottom-6 group-hover:scale-110 transition-transform duration-500" />
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
            <Plus className="text-blue-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Peças Doadas</p>
            <h3 className="text-xl font-bold text-gray-900">12 Itens</h3>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center">
            <MessageCircle className="text-purple-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Mensagens</p>
            <h3 className="text-xl font-bold text-gray-900">3 Novas</h3>
          </div>
        </div>
      </div>

      {/* Seção Principal: Destaques */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recomendado para você</h2>
          <button className="text-emerald-600 font-semibold flex items-center space-x-1 hover:underline">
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
                <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                  <Heart className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-600 shadow-sm">
                    {item.credits} Créditos
                  </span>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-semibold text-gray-700">{item.rating}</span>
                  </div>
                </div>
                
                <p className="text-gray-500 text-sm mb-4">Tamanho {item.size} • {item.condition}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs">
                      {item.owner.charAt(0)}
                    </div>
                    <span className="text-sm text-gray-600">{item.owner}</span>
                  </div>
                  <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-xl text-sm font-bold transition-colors">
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
