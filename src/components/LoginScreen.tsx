import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, MapPin, Sparkles, Instagram } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import fullLogo from '../assets/full_logo.jpg';
import logo from '../assets/logo.png';
import { AVATAR_OPTIONS } from '../data/catalog';

const AVAILABLE_SIZES = ['PP', 'P', 'M', 'G', 'GG', 'XGG'];
const AVAILABLE_PIECES = [
  { id: 'blusas', label: 'Blusas & Casacos' },
  { id: 'calcas', label: 'Calças & Jeans' },
  { id: 'vestidos', label: 'Vestidos' },
  { id: 'acessorios', label: 'Acessórios & Bolsas' },
];

export const LoginScreen: React.FC = () => {
  const { login, signup, showToast } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [password, setPassword] = useState('');
  const [preferredSizes, setPreferredSizes] = useState<string[]>(['M']);
  const [preferredCategories, setPreferredCategories] = useState<string[]>(['blusas']);

  const toggleSize = (size: string) => {
    setPreferredSizes(prev =>
      prev.includes(size) ? (prev.length > 1 ? prev.filter(s => s !== size) : prev) : [...prev, size]
    );
  };

  const toggleCategory = (catId: string) => {
    setPreferredCategories(prev =>
      prev.includes(catId) ? (prev.length > 1 ? prev.filter(c => c !== catId) : prev) : [...prev, catId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const success = login(email);
      if (!success) {
        showToast('Usuário não encontrado! Por favor, cadastre-se.', 'error');
      }
    } else {
      signup({ 
        name, 
        email, 
        location, 
        instagramHandle: instagramHandle.trim(), 
        preferences: { preferredSizes, preferredCategories } 
      });
      showToast(`Bem-vinda(o), ${name}! Quase lá...`, 'success');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Lado Esquerdo - Visual (Desktop) */}
      <div className="hidden md:flex md:w-1/2 bg-navy p-12 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="mb-12">
            <img src={fullLogo} className="w-full max-w-[280px] rounded-3xl shadow-2xl border-4 border-white/20" alt="ReVeste Clube Full Logo" />
          </div>
          <h1 className="text-5xl font-black text-white leading-tight mb-6">
            Sua jornada na moda <br /> sustentável começa aqui.
          </h1>
          <p className="text-white/80 text-xl max-w-md">
            Troque peças, ganhe ReVeste Coins e faça parte de uma comunidade que valoriza o planeta tanto quanto o estilo.
          </p>
        </div>

        <div className="relative z-10 flex items-center space-x-4 text-white/80 font-bold">
          <div className="flex -space-x-3">
            {AVATAR_OPTIONS.slice(0, 4).map(avatar => (
              <img key={avatar.id} src={avatar.url} className="w-10 h-10 rounded-full border-2 border-navy bg-white" alt={avatar.name} />
            ))}
          </div>
          <span>+2.000 membros já estão trocando!</span>
        </div>

        {/* Elementos abstratos de fundo */}
        <div className="absolute top-[-10%] right-[-10%] w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-60 h-60 bg-olive/20 rounded-full blur-2xl"></div>
      </div>

      {/* Lado Direito - Form (Mobile & Desktop) */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-20 lg:px-32 bg-white">
        <div className="max-w-md mx-auto w-full space-y-8">
          <div className="md:hidden flex justify-center mb-8">
            <img src={logo} className="w-auto h-16 object-contain" alt="ReVeste Clube Logo" />
          </div>

          <div>
            <h2 className="text-3xl font-black text-navy mb-2">
              {isLogin ? 'Bem-vinda de volta!' : 'Crie sua conta'}
            </h2>
            <p className="text-graphite font-medium">
              {isLogin ? 'Sentimos sua falta! Entre para ver as novidades.' : 'Junte-se ao clube e comece a renovar seu closet.'}
            </p>
          </div>

          <div className="flex p-1 bg-gray-100 rounded-2xl">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${isLogin ? 'bg-white text-olive shadow-sm' : 'text-graphite hover:text-navy'
                }`}
            >
              ENTRAR
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${!isLogin ? 'bg-white text-olive shadow-sm' : 'text-graphite hover:text-navy'
                }`}
            >
              CADASTRAR
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Nome Completo</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5 group-focus-within:text-olive transition-colors" />
                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full pl-12 pr-4 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">E-mail</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5 group-focus-within:text-olive transition-colors" />
                <input
                  type="email"
                  placeholder="exemplo@gmail.com"
                  className="w-full pl-12 pr-4 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Localização</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5 group-focus-within:text-olive transition-colors" />
                  <input
                    type="text"
                    placeholder="Ex: Recife, PE"
                    className="w-full pl-12 pr-4 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="space-y-1">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-black text-graphite/60 uppercase tracking-widest">Instagram (@)</label>
                  <span className="text-[10px] font-bold text-graphite/40 uppercase tracking-wider">Opcional</span>
                </div>
                <div className="relative group">
                  <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5 group-focus-within:text-olive transition-colors" />
                  <input
                    type="text"
                    placeholder="@seuperfil (opcional)"
                    className="w-full pl-12 pr-4 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                  />
                </div>
              </div>
            )}


            <div className="space-y-1">
              <label className="text-xs font-black text-graphite/60 uppercase tracking-widest ml-1">Senha</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/60 w-5 h-5 group-focus-within:text-olive transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-offwhite border-2 border-transparent rounded-2xl focus:bg-white focus:border-olive focus:outline-none transition-all font-medium"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-graphite/60 hover:text-olive transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="pt-3 border-t border-gray-100 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-navy uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-olive" />
                    <span>Estilo preferido</span>
                  </h3>
                  <p className="text-xs text-graphite/60 font-medium">
                    Personalize as roupas e tamanhos que você quer ver primeiro
                  </p>
                </div>

                {/* Tamanhos de roupa */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black text-graphite/60 uppercase tracking-wider">
                    Tamanhos para visualizar:
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_SIZES.map(size => {
                      const isSelected = preferredSizes.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSize(size)}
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
                      const isSelected = preferredCategories.includes(piece.id);
                      return (
                        <button
                          key={piece.id}
                          type="button"
                          onClick={() => toggleCategory(piece.id)}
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
            )}

            <button
              type="submit"
              className="w-full bg-olive text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-olive/20 hover:bg-olive/90 hover:translate-y-[-2px] active:translate-y-0 transition-all flex items-center justify-center space-x-2 group"
            >
              <span>{isLogin ? 'ENTRAR' : 'COMEÇAR AGORA'}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="text-center">
            <a href="#" className="text-sm font-bold text-olive hover:underline">Esqueceu sua senha?</a>
          </div>
        </div>
      </div>
    </div>
  );
}
