import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, MapPin } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import fullLogo from '../assets/full_logo.jpg';
import logo from '../assets/logo.png';
import { AVATAR_OPTIONS } from '../data/catalog';

export const LoginScreen: React.FC = () => {
  const { login, signup, showToast } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      const success = login(email);
      if (!success) {
        showToast('Usuário não encontrado! Por favor, cadastre-se.', 'error');
      }
    } else {
      signup({ name, email, location, instagramHandle: '' });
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
            Troque peças, ganhe créditos e faça parte de uma comunidade que valoriza o planeta tanto quanto o estilo.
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
