import React, { useState, useRef, useEffect } from 'react';
import { Settings, Star, Award, Camera, Edit3, Plus, Grid, List, ChevronRight, X, MapPin, RefreshCcw, LogOut, Upload, Check, Sparkles, Instagram } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CLOTHING_CATALOG_BY_CATEGORY, compressImageFile, getAvatarBySeed } from '../data/catalog';

const AVAILABLE_SIZES = ['PP', 'P', 'M', 'G', 'GG', 'XGG'];
const AVAILABLE_PIECES = [
  { id: 'blusas', label: 'Blusas & Casacos' },
  { id: 'calcas', label: 'Calças & Jeans' },
  { id: 'vestidos', label: 'Vestidos' },
  { id: 'acessorios', label: 'Acessórios & Bolsas' },
];

const ProfileScreen: React.FC = () => {
  const { items, userStats, addDonation, evaluations, updateUserStats, logout, setIsAvatarSelecting, showToast, removePlan } = useAppContext();
  const hasPlan = Boolean(userStats.level && userStats.level !== 'Nenhum' && userStats.level !== 'Sem plano');
  const [activeTab, setActiveTab] = useState('guarda-roupa');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [customUploadInfo, setCustomUploadInfo] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const natureBanner = "https://images.pexels.com/photos/1424239/pexels-photo-1424239.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";

  const categories = [
    { id: 'blusas', label: 'Blusas & Casacos', defaultSize: 'M' },
    { id: 'calcas', label: 'Calças & Jeans', defaultSize: 'M' },
    { id: 'vestidos', label: 'Vestidos', defaultSize: 'M' },
    { id: 'acessorios', label: 'Acessórios & Bolsas', defaultSize: 'Único' },
  ];

  // Donation Form State
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    size: 'M',
    condition: 'Excelente',
    category: 'blusas',
    credits: 40,
    image: CLOTHING_CATALOG_BY_CATEGORY.blusas[0].url
  });

  const currentCategoryPhotos = CLOTHING_CATALOG_BY_CATEGORY[formData.category] || CLOTHING_CATALOG_BY_CATEGORY.blusas;

  const handleCategoryChange = (newCategory: string) => {
    const photos = CLOTHING_CATALOG_BY_CATEGORY[newCategory] || CLOTHING_CATALOG_BY_CATEGORY.blusas;
    const isUsingCustomUpload = customUploadInfo !== null;
    setFormData(prev => ({
      ...prev,
      category: newCategory,
      size: newCategory === 'acessorios' ? 'Único' : (prev.size === 'Único' ? 'M' : prev.size),
      image: isUsingCustomUpload ? prev.image : photos[0].url,
    }));
  };

  const handleConditionChange = (newCondition: string) => {
    const suggestedCredits = newCondition === 'Nova' ? 50 : newCondition === 'Excelente' ? 40 : 30;
    setFormData(prev => ({
      ...prev,
      condition: newCondition,
      credits: suggestedCredits,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    try {
      const compressedDataUrl = await compressImageFile(file);
      setFormData(prev => ({ ...prev, image: compressedDataUrl }));
      setCustomUploadInfo('Sua foto foi carregada');
      showToast('Foto adicionada com sucesso!', 'success');
    } catch {
      showToast('Não foi possível carregar essa imagem. Tente outra foto.', 'error');
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Edit Profile State
  const [editData, setEditData] = useState({
    name: userStats.name,
    location: userStats.location,
    instagramHandle: userStats.instagramHandle,
    preferredSizes: userStats.preferences?.preferredSizes || ['M'],
    preferredCategories: userStats.preferences?.preferredCategories || ['blusas']
  });

  useEffect(() => {
    setEditData({
      name: userStats.name,
      location: userStats.location,
      instagramHandle: userStats.instagramHandle,
      preferredSizes: userStats.preferences?.preferredSizes || ['M'],
      preferredCategories: userStats.preferences?.preferredCategories || ['blusas']
    });
  }, [userStats]);

  const toggleEditSize = (size: string) => {
    setEditData(prev => ({
      ...prev,
      preferredSizes: prev.preferredSizes.includes(size)
        ? (prev.preferredSizes.length > 1 ? prev.preferredSizes.filter(s => s !== size) : prev.preferredSizes)
        : [...prev.preferredSizes, size]
    }));
  };

  const toggleEditCategory = (catId: string) => {
    setEditData(prev => ({
      ...prev,
      preferredCategories: prev.preferredCategories.includes(catId)
        ? (prev.preferredCategories.length > 1 ? prev.preferredCategories.filter(c => c !== catId) : prev.preferredCategories)
        : [...prev.preferredCategories, catId]
    }));
  };

  const myItems = items.filter(item => item.owner === 'Você');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDonation(formData);
    setIsModalOpen(false);
    setCustomUploadInfo(null);
    setFormData({
      title: '',
      brand: '',
      size: 'M',
      condition: 'Excelente',
      category: 'blusas',
      credits: 40,
      image: CLOTHING_CATALOG_BY_CATEGORY.blusas[0].url
    });
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserStats({
      name: editData.name,
      location: editData.location,
      instagramHandle: editData.instagramHandle,
      preferences: {
        preferredSizes: editData.preferredSizes,
        preferredCategories: editData.preferredCategories
      }
    });
    showToast('Perfil e estilo preferido atualizados!', 'success');
    setIsEditModalOpen(false);
  };

  const handleResetApp = () => {
    if (confirm("Tem certeza que deseja resetar todos os dados? Isso apagará sua conta e itens.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Profile Header Card */}
      <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm relative">
        <div className="h-48 md:h-72 relative overflow-hidden">
          <img src={natureBanner} className="w-full h-full object-cover opacity-60" alt="Nature Banner" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
        </div>

        <div className="px-6 pb-6 md:px-10 md:pb-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end -mt-20 md:-mt-28 gap-6">
            <div className="relative group">
              <div className="w-36 h-32 md:w-52 md:h-52 bg-white rounded-full p-2 shadow-xl border-4 border-white">
                <img
                  src={userStats.avatar || getAvatarBySeed(userStats.name || 'Visitante')}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <button 
                onClick={() => setIsAvatarSelecting(true)}
                className="absolute bottom-4 right-4 w-11 h-11 bg-olive text-white rounded-full border-4 border-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-black text-navy">{userStats.name}</h1>
                {hasPlan && (
                  <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 border border-yellow-200 pl-3.5 pr-2 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                    <div className="flex items-center space-x-1.5">
                      <Award className="w-3.5 h-3.5 text-yellow-600" />
                      <span>Membro {userStats.level}</span>
                    </div>
                    <button
                      onClick={() => removePlan()}
                      className="px-2 py-0.5 bg-white hover:bg-red-50 text-graphite/60 hover:text-red-600 rounded-full text-[9px] font-bold tracking-normal transition-colors border border-yellow-200 hover:border-red-200 cursor-pointer shadow-2xs"
                      title="Remover plano"
                    >
                      Remover
                    </button>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-graphite/60 font-bold text-sm flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-olive" />
                  {userStats.location || 'Brasil'}
                </p>
                {userStats.instagramHandle && (
                  <p className="text-graphite/60 font-bold text-sm flex items-center gap-1.5">
                    <Instagram className="w-4 h-4 text-pink-600" />
                    <span>@{userStats.instagramHandle.replace('@', '')}</span>
                  </p>
                )}
                {userStats.preferences && (
                  <button
                    onClick={() => setIsEditModalOpen(true)}
                    className="flex items-center gap-1.5 text-xs font-bold text-olive bg-olive/10 hover:bg-olive/20 px-3 py-1 rounded-full transition-colors cursor-pointer border border-olive/20"
                    title="Editar preferências de estilo"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-olive" />
                    <span>Estilo: Tam {userStats.preferences.preferredSizes?.join(', ') || 'M'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center space-x-1.5 bg-offwhite px-3 py-1.5 rounded-xl border border-gray-100">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-black text-navy text-lg">{userStats.rating}</span>
                  <span className="text-graphite/40 text-xs font-bold uppercase tracking-tighter">({userStats.trades} trocas)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mb-2">
              <button
                onClick={() => setIsEditModalOpen(true)}
                className="flex-1 md:flex-none px-8 py-4 bg-navy text-white rounded-2xl font-black text-sm flex items-center justify-center space-x-2 hover:bg-navy/90 transition-all shadow-lg shadow-navy/10 active:scale-95 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>Editar Perfil</span>
              </button>
              <button
                onClick={() => setIsSettingsModalOpen(true)}
                className="p-4 bg-offwhite rounded-2xl text-navy hover:bg-gray-100 transition-colors border border-gray-100 active:scale-95 cursor-pointer"
              >
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'ReVeste Coins', value: userStats.credits, color: 'text-olive', bg: 'bg-olive/10' },
          { label: 'Doações', value: userStats.donations, color: 'text-navy', bg: 'bg-navy/10' },
          { label: 'Trocas', value: userStats.trades, color: 'text-navy', bg: 'bg-navy/10' },
          { label: 'Seguidores', value: '0', color: 'text-navy', bg: 'bg-navy/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-50 shadow-sm flex flex-col items-center justify-center text-center space-y-1 hover:translate-y-[-2px] transition-transform">
            <span className={`text-3xl font-black ${stat.color}`}>{stat.value}</span>
            <span className="text-sm text-graphite/60 font-bold uppercase tracking-wider">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 px-6 bg-offwhite/50">
          <button
            onClick={() => setActiveTab('guarda-roupa')}
            className={`py-6 px-4 text-sm font-black uppercase tracking-widest relative transition-colors ${activeTab === 'guarda-roupa' ? 'text-olive' : 'text-graphite/60 hover:text-graphite'
              }`}
          >
            Meu Guarda-roupa
            {activeTab === 'guarda-roupa' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-olive rounded-t-full" />}
          </button>
          <button
            onClick={() => setActiveTab('avaliacoes')}
            className={`py-6 px-4 text-sm font-black uppercase tracking-widest relative transition-colors ${activeTab === 'avaliacoes' ? 'text-olive' : 'text-graphite/60 hover:text-graphite'
              }`}
          >
            Avaliações
            {activeTab === 'avaliacoes' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-olive rounded-t-full" />}
          </button>
        </div>

        <div className="p-6 md:p-10">
          {activeTab === 'guarda-roupa' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-navy">Minhas Peças ({myItems.length})</h3>
                <div className="flex gap-2">
                  <button className="p-2 bg-offwhite rounded-lg text-graphite/40"><List className="w-5 h-5" /></button>
                  <button className="p-2 bg-olive/10 rounded-lg text-olive"><Grid className="w-5 h-5" /></button>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="ml-2 bg-olive text-white px-4 py-2 rounded-xl font-black text-sm flex items-center space-x-2 hover:bg-olive/90 transition-all shadow-md shadow-olive/10"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Adicionar Peça</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myItems.map((item) => (
                  <div key={item.id} className="group border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-square">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-3 left-3">
                        <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full shadow-sm ${item.status === 'Disponível' ? 'bg-olive text-white' :
                          item.status === 'Trocada' ? 'bg-navy text-white' : 'bg-yellow-500 text-white'
                          }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-5 flex justify-between items-center bg-white border-t border-gray-50">
                      <div>
                        <h4 className="font-black text-navy">{item.title}</h4>
                        <span className="text-olive font-black text-sm">{item.credits} ReVeste Coins</span>
                      </div>
                      <button className="p-2 bg-offwhite rounded-xl hover:bg-gray-100 transition-colors">
                        <ChevronRight className="w-5 h-5 text-graphite/40" />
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
                  <div key={evalItem.id} className="bg-offwhite rounded-3xl p-6 border border-gray-100 flex gap-4 animate-in slide-in-from-bottom-4 duration-300">
                    <img src={evalItem.userAvatar} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt={evalItem.userName} />
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-navy">{evalItem.userName}</h4>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3 h-3 ${s <= evalItem.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-graphite/40 uppercase tracking-widest">{evalItem.date}</span>
                      </div>
                      <p className="text-sm text-graphite/80 font-medium italic leading-relaxed">"{evalItem.comment}"</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 space-y-4">
                  <div className="w-20 h-20 bg-offwhite rounded-full flex items-center justify-center mx-auto">
                    <Star className="w-10 h-10 text-graphite/20" />
                  </div>
                  <h3 className="text-xl font-black text-navy">Nenhuma avaliação ainda</h3>
                  <p className="text-graphite/60 max-w-xs mx-auto font-medium text-sm">Suas avaliações aparecerão aqui assim que você completar sua primeira troca!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Donation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg max-h-[92vh] overflow-y-auto animate-in fade-in zoom-in duration-300 shadow-2xl my-auto">
            <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-black text-navy">Doar nova peça</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-offwhite rounded-full transition-colors">
                <X className="w-6 h-6 text-graphite/40" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
              {/* 1. Categoria (muda automaticamente as fotos sugeridas) */}
              <div className="space-y-2">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">1. Categoria da Peça</label>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`py-3 px-4 rounded-xl text-xs font-black transition-all border-2 ${
                        formData.category === cat.id
                          ? 'bg-olive text-white border-olive shadow-sm'
                          : 'bg-offwhite text-graphite/70 border-transparent hover:border-olive/20'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Imagem correspondente à categoria OU Upload comprimido */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">
                    2. Foto da Peça ({categories.find(c => c.id === formData.category)?.label})
                  </label>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingImage}
                    className="text-xs font-black text-olive hover:underline flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploadingImage ? 'Carregando...' : 'Enviar minha foto'}</span>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>

                {customUploadInfo && (
                  <div className="flex items-center justify-between bg-olive/10 border border-olive/20 px-4 py-2.5 rounded-xl">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img src={formData.image} alt="Upload" className="w-10 h-10 rounded-lg object-cover border border-white shadow-sm" />
                      <p className="text-xs font-black text-olive flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Foto da sua peça selecionada
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomUploadInfo(null);
                        setFormData(prev => ({ ...prev, image: currentCategoryPhotos[0].url }));
                      }}
                      className="text-[10px] font-black text-graphite/60 hover:text-red-500 uppercase ml-2"
                    >
                      Remover
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-4 gap-2.5">
                  {currentCategoryPhotos.map((photo, i) => {
                    const isSelected = formData.image === photo.url && !customUploadInfo;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setCustomUploadInfo(null);
                          setFormData({ ...formData, image: photo.url });
                        }}
                        className={`relative aspect-square rounded-2xl overflow-hidden border-4 transition-all ${
                          isSelected
                            ? 'border-olive scale-95 shadow-lg'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={photo.url} className="w-full h-full object-cover" alt="Opção" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Título da Peça */}
              <div className="space-y-2">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Nome / Descrição da Peça</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Calça Jeans Mom, Vestido Linho, Jaqueta..."
                  className="w-full px-5 py-3.5 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              {/* 4. Marca e Tamanho */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Marca</label>
                  <input
                    type="text"
                    placeholder="Ex: Zara, Levi's, Renner..."
                    className="w-full px-5 py-3.5 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                    value={formData.brand}
                    onChange={e => setFormData({ ...formData, brand: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Tamanho</label>
                  <select
                    className="w-full px-5 py-3.5 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium appearance-none"
                    value={formData.size}
                    onChange={e => setFormData({ ...formData, size: e.target.value })}
                  >
                    <option value="Único">Único</option>
                    <option value="PP">PP</option>
                    <option value="P">P</option>
                    <option value="M">M</option>
                    <option value="G">G</option>
                    <option value="GG">GG</option>
                  </select>
                </div>
              </div>

              {/* 5. Condição e ReVeste Coins */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Condição da Peça</label>
                  <span className="text-xs font-black text-olive">Valor: {formData.credits} ReVeste Coins</span>
                </div>
                <div className="flex gap-2">
                  {['Nova', 'Excelente', 'Muito bom'].map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleConditionChange(c)}
                      className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${formData.condition === c ? 'bg-olive text-white' : 'bg-offwhite text-graphite/60 hover:bg-gray-100'
                        }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-olive text-white py-4 rounded-2xl font-black text-base md:text-lg shadow-lg shadow-olive/20 hover:bg-olive/90 hover:translate-y-[-2px] active:translate-y-0 transition-all"
              >
                PUBLICAR E GANHAR +{formData.credits} REVESTE COINS
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-300 shadow-2xl">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black text-navy">Editar Perfil</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-offwhite rounded-full transition-colors">
                <X className="w-6 h-6 text-graphite/40" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Nome Completo</label>
                <input
                  required
                  type="text"
                  className="w-full px-5 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  value={editData.name}
                  onChange={e => setEditData({ ...editData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Localização</label>
                <input
                  required
                  type="text"
                  className="w-full px-5 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  value={editData.location}
                  onChange={e => setEditData({ ...editData, location: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest">Instagram (@)</label>
                  <span className="text-[10px] font-bold text-graphite/40 uppercase tracking-wider">Opcional</span>
                </div>
                <input
                  type="text"
                  placeholder="@seuperfil (opcional)"
                  className="w-full px-5 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  value={editData.instagramHandle}
                  onChange={e => setEditData({ ...editData, instagramHandle: e.target.value })}
                />
              </div>

              {/* Estilo Preferido */}
              <div className="pt-4 border-t border-gray-100 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-navy uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-olive" />
                    <span>Estilo preferido</span>
                  </h3>
                  <p className="text-xs text-graphite/60 font-medium">
                    Escolha os tamanhos e tipos de peças que você prefere ver no clube
                  </p>
                </div>

                {/* Tamanhos de roupa */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-graphite/60 uppercase tracking-wider">
                    Tamanhos para visualizar:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_SIZES.map(size => {
                      const isSelected = editData.preferredSizes.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleEditSize(size)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-olive text-white border-olive shadow-sm scale-105'
                              : 'bg-offwhite text-graphite/70 border-gray-200 hover:border-olive/40'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Peças com preferência */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-graphite/60 uppercase tracking-wider">
                    Peças de sua preferência:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_PIECES.map(piece => {
                      const isSelected = editData.preferredCategories.includes(piece.id);
                      return (
                        <button
                          key={piece.id}
                          type="button"
                          onClick={() => toggleEditCategory(piece.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-olive text-white border-olive shadow-sm'
                              : 'bg-offwhite text-graphite/70 border-gray-200 hover:border-olive/40'
                          }`}
                        >
                          {piece.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-olive text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-olive/20 hover:bg-olive/90 hover:translate-y-[-2px] active:translate-y-0 transition-all cursor-pointer"
              >
                SALVAR ALTERAÇÕES
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-300 shadow-2xl">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black text-navy">Configurações</h2>
              <button onClick={() => setIsSettingsModalOpen(false)} className="p-2 hover:bg-offwhite rounded-full transition-colors">
                <X className="w-6 h-6 text-graphite/40" />
              </button>
            </div>

            <div className="p-8 space-y-4">
              {hasPlan && (
                <button
                  onClick={() => {
                    removePlan();
                    setIsSettingsModalOpen(false);
                  }}
                  className="w-full p-5 bg-offwhite rounded-2xl border border-gray-100 flex items-center gap-4 hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-yellow-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="font-black text-sm uppercase">Remover Plano ({userStats.level})</p>
                    <p className="text-[10px] font-bold text-graphite/40 uppercase">Ficar sem plano de assinatura</p>
                  </div>
                  <span className="text-xs font-black text-red-500 uppercase px-3 py-1.5 bg-white rounded-xl border border-red-100 shadow-sm">
                    Remover
                  </span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsSettingsModalOpen(false);
                  setIsEditModalOpen(true);
                }}
                className="w-full p-5 bg-offwhite rounded-2xl border border-gray-100 flex items-center gap-4 hover:bg-olive/10 hover:border-olive/20 hover:text-olive transition-all group cursor-pointer"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-olive group-hover:bg-olive group-hover:text-white transition-colors">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-left flex-1">
                  <p className="font-black text-sm uppercase">Estilo Preferido</p>
                  <p className="text-[10px] font-bold text-graphite/40 uppercase">Tamanhos e peças favoritas</p>
                </div>
              </button>

              <button
                onClick={handleResetApp}
                className="w-full p-5 bg-offwhite rounded-2xl border border-gray-100 flex items-center gap-4 hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-all group"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <RefreshCcw className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-black text-sm uppercase">Resetar Dados</p>
                  <p className="text-[10px] font-bold text-graphite/40 uppercase">Limpar cache e itens</p>
                </div>
              </button>

              <button
                onClick={logout}
                className="w-full p-5 bg-offwhite rounded-2xl border border-gray-100 flex items-center gap-4 hover:bg-gray-100 transition-all"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-navy">
                  <LogOut className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="font-black text-sm uppercase text-navy">Encerrar Sessão</p>
                  <p className="text-[10px] font-bold text-graphite/40 uppercase text-navy/40">Sair da conta atual</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;
