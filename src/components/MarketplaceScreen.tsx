import React, { useState } from 'react';
import { Filter, Search, Heart, Star, ShoppingBag } from 'lucide-react';

const MarketplaceScreen: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('todos');
  
  const filters = [
    { id: 'todos', label: 'Todos' },
    { id: 'blusas', label: 'Blusas' },
    { id: 'calcas', label: 'Calças' },
    { id: 'vestidos', label: 'Vestidos' },
    { id: 'acessorios', label: 'Acessórios' }
  ];

  const items = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
      title: 'Blusa Vintage',
      brand: 'Zara',
      size: 'M',
      credits: 45,
      owner: 'Ana Silva',
      rating: 4.8,
      condition: 'Excelente',
      category: 'blusas',
      liked: false
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
      title: 'Jaqueta Jeans',
      brand: 'Levi\'s',
      size: 'G',
      credits: 60,
      owner: 'Maria Santos',
      rating: 5.0,
      condition: 'Nova',
      category: 'blusas',
      liked: true
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg',
      title: 'Vestido Floral',
      brand: 'H&M',
      size: 'P',
      credits: 55,
      owner: 'Julia Costa',
      rating: 4.9,
      condition: 'Muito bom',
      category: 'vestidos',
      liked: false
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
      title: 'Calça Social',
      brand: 'Renner',
      size: 'M',
      credits: 40,
      owner: 'Carlos Lima',
      rating: 4.7,
      condition: 'Excelente',
      category: 'calcas',
      liked: false
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
      title: 'Bolsa de Couro',
      brand: 'Arezzo',
      size: 'Único',
      credits: 80,
      owner: 'Fernanda Souza',
      rating: 4.8,
      condition: 'Excelente',
      category: 'acessorios',
      liked: true
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg',
      title: 'Camiseta Básica',
      brand: 'C&A',
      size: 'G',
      credits: 25,
      owner: 'Pedro Oliveira',
      rating: 4.5,
      condition: 'Bom',
      category: 'blusas',
      liked: false
    }
  ];

  const filteredItems = selectedFilter === 'todos' 
    ? items 
    : items.filter(item => item.category === selectedFilter);

  return (
    <div className="space-y-6">
      {/* Search and Filters Header */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
          
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar por marca, tipo, cor..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
            />
          </div>

          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 transition-colors">
            <Filter className="w-5 h-5" />
            <span className="font-semibold">Filtros</span>
          </button>
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-emerald-500 text-white shadow-md shadow-emerald-100'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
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
              <button className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-lg">
                <Heart className={`w-5 h-5 ${item.liked ? 'text-red-500 fill-current' : ''}`} />
              </button>
              
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-full ${
                  item.condition === 'Nova' ? 'bg-green-500 text-white' :
                  item.condition === 'Excelente' ? 'bg-blue-500 text-white' :
                  'bg-yellow-500 text-white'
                }`}>
                  {item.condition}
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <button className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-emerald-600 transition-colors">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Trocar Agora</span>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight group-hover:text-emerald-600 transition-colors">{item.title}</h3>
                  <p className="text-xs text-gray-500 font-medium">{item.brand} • Tam. {item.size}</p>
                </div>
                <div className="flex items-center space-x-1 bg-gray-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-yellow-500 fill-current" />
                  <span className="text-xs font-bold text-gray-700">{item.rating}</span>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-medium">Valor de troca</span>
                  <span className="text-lg font-black text-emerald-600 leading-none">{item.credits} ₹</span>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${item.owner}`} alt={item.owner} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination / Load More */}
      <div className="flex justify-center pt-8">
        <button className="px-8 py-4 bg-white border-2 border-emerald-500 text-emerald-600 rounded-2xl font-black hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-lg shadow-emerald-100">
          Carregar mais tesouros
        </button>
      </div>
    </div>
  );
};

export default MarketplaceScreen;
