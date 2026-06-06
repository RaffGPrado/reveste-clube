import React, { useState } from 'react';
import { Settings, Star, Award, Camera, Edit3, Plus, Grid, List, ChevronRight, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ProfileScreen: React.FC = () => {
  const { items, userStats, addDonation, showToast, evaluations } = useAppContext();
  const [activeTab, setActiveTab] = useState('guarda-roupa');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const mockImages = [
    'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg',
    'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg',
    'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg',
    'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
    'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg',
    'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg'
  ];

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    size: 'M',
    condition: 'Excelente',
    category: 'blusas',
    credits: 30,
    image: mockImages[0]
  });

  const myItems = items.filter(item => item.owner === 'Você');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDonation(formData);
    setIsModalOpen(false);
    setFormData({
      title: '',
      brand: '',
      size: 'M',
      condition: 'Excelente',
      category: 'blusas',
      credits: 30,
      image: mockImages[0]
    });
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Profile Header Card */}
      <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm relative">
        <div className="h-32 md:h-48 bg-gradient-to-r from-emerald-400 to-blue-500"></div>
        <div className="px-6 pb-6 md:px-10 md:pb-10">
          <div className="flex flex-col md:flex-row md:items-end -mt-16 md:-mt-20 gap-6">
            <div className="relative group">
              <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full p-2 shadow-xl border-4 border-white">
                <img
                  src={userStats.avatar || "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-emerald-500 text-white rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-transform">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-black text-gray-900">{userStats.name}</h1>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-black uppercase flex items-center space-x-1">
                  <Award className="w-3 h-3" />
                  <span>{userStats.level}</span>
                </span>
              </div>
              <p className="text-gray-500 font-medium">@{userStats.name.toLowerCase().replace(/\s+/g, '.')} • {userStats.location || 'Brasil'}</p>
              
              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-black text-gray-900">{userStats.rating}</span>
                  <span className="text-gray-400 text-sm">({userStats.trades} trocas)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 md:flex-none px-6 py-3 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors">
                <Edit3 className="w-4 h-4" />
                <span>Editar Perfil</span>
              </button>
              <button className="p-3 bg-gray-100 rounded-2xl text-gray-600 hover:bg-gray-200 transition-colors">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Créditos', value: userStats.credits, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Doações', value: userStats.donations, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Trocas', value: userStats.trades, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Seguidores', value: '1.2k', color: 'text-pink-600', bg: 'bg-pink-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm flex flex-col items-center justify-center text-center space-y-1">
            <span className={`text-3xl font-black ${stat.color}`}>{stat.value}</span>
            <span className="text-sm text-gray-500 font-bold uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 px-6">
          <button
            onClick={() => setActiveTab('guarda-roupa')}
            className={`py-6 px-4 text-sm font-black uppercase tracking-widest relative transition-colors ${
              activeTab === 'guarda-roupa' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Meu Guarda-roupa
            {activeTab === 'guarda-roupa' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-t-full" />}
          </button>
          <button
            onClick={() => setActiveTab('avaliacoes')}
            className={`py-6 px-4 text-sm font-black uppercase tracking-widest relative transition-colors ${
              activeTab === 'avaliacoes' ? 'text-emerald-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Avaliações
            {activeTab === 'avaliacoes' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-t-full" />}
          </button>
        </div>

        <div className="p-6 md:p-10">
          {activeTab === 'guarda-roupa' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-gray-900">Minhas Peças ({myItems.length})</h3>
                <div className="flex gap-2">
                  <button className="p-2 bg-gray-50 rounded-lg text-gray-400"><List className="w-5 h-5" /></button>
                  <button className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><Grid className="w-5 h-5" /></button>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="ml-2 bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold flex items-center space-x-2 hover:bg-emerald-600 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Peça</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myItems.map((item) => (
                  <div key={item.id} className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative aspect-square">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-3 left-3">
                        <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full ${
                          item.status === 'Disponível' ? 'bg-green-500 text-white' :
                          item.status === 'Trocada' ? 'bg-blue-500 text-white' : 'bg-yellow-500 text-white'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex justify-between items-center bg-white">
                      <div>
                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                        <span className="text-emerald-600 font-black text-sm">{item.credits} ₹</span>
                      </div>
                      <button className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {activeTab === 'avaliacoes' && (
            <div className="space-y-6">
              {evaluations.length > 0 ? (
                evaluations.map((evalItem) => (
                  <div key={evalItem.id} className="bg-gray-50 rounded-3xl p-6 border border-gray-100 flex gap-4 animate-in slide-in-from-bottom-4 duration-300">
                    <img src={evalItem.userAvatar} className="w-12 h-12 rounded-xl object-cover" alt={evalItem.userName} />
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-900">{evalItem.userName}</h4>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3 h-3 ${s <= evalItem.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{evalItem.date}</span>
                      </div>
                      <p className="text-sm text-gray-600 font-medium italic">"{evalItem.comment}"</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto">
                    <Star className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Nenhuma avaliação ainda</h3>
                  <p className="text-gray-500 max-w-xs mx-auto">Suas avaliações aparecerão aqui assim que você completar sua primeira troca!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Donation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black text-gray-900">Doar nova peça</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Escolha uma imagem (Simulação)</label>
                <div className="grid grid-cols-6 gap-2">
                  {mockImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setFormData({...formData, image: img})}
                      className={`relative aspect-square rounded-xl overflow-hidden border-4 transition-all ${
                        formData.image === img ? 'border-emerald-500 scale-95 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="Opção" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">O que você vai doar?</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Blusa Floral, Calça Jeans..."
                  className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:outline-none transition-all font-medium"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Marca</label>
                  <input
                    type="text"
                    placeholder="Ex: Zara, Nike..."
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:outline-none transition-all font-medium"
                    value={formData.brand}
                    onChange={e => setFormData({...formData, brand: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Tamanho</label>
                  <select 
                    className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-emerald-500 focus:outline-none transition-all font-medium appearance-none"
                    value={formData.size}
                    onChange={e => setFormData({...formData, size: e.target.value})}
                  >
                    <option>PP</option>
                    <option>P</option>
                    <option>M</option>
                    <option>G</option>
                    <option>GG</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Condição</label>
                <div className="flex gap-2">
                  {['Nova', 'Excelente', 'Muito bom'].map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFormData({...formData, condition: c})}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${
                        formData.condition === c ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:translate-y-[-2px] active:translate-y-0 transition-all"
              >
                PUBLICAR E GANHAR CRÉDITOS
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;
