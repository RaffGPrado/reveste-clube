import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Check, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';

const AvatarSelectionScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const { setAvatar, userStats } = useAppContext();
  
  const avatars = [
    'https://i.pravatar.cc/150?u=1',
    'https://i.pravatar.cc/150?u=2',
    'https://i.pravatar.cc/150?u=3',
    'https://i.pravatar.cc/150?u=4',
    'https://i.pravatar.cc/150?u=5',
    'https://i.pravatar.cc/150?u=6',
    'https://i.pravatar.cc/150?u=7',
    'https://i.pravatar.cc/150?u=8',
  ];

  const handleSelect = (url: string) => {
    setAvatar(url);
  };

  return (
    <div className="min-h-screen bg-emerald-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-[3rem] shadow-2xl shadow-emerald-200/50 max-w-2xl w-full p-8 md:p-12 space-y-10">
        <div className="text-center space-y-4">
          <div className="flex justify-center mb-6">
            <img src={logo} className="w-auto h-20 object-contain drop-shadow-md" alt="ReVeSte Logo" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 leading-tight">
            Quase lá, {userStats.name.split(' ')[0]}!
          </h1>
          <p className="text-gray-500 font-medium text-lg">
            Escolha um ícone para representar você na nossa comunidade.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {avatars.map((url, i) => (
            <button
              key={i}
              onClick={() => handleSelect(url)}
              className={`relative aspect-square rounded-[2rem] overflow-hidden border-4 transition-all duration-300 ${
                userStats.avatar === url 
                  ? 'border-emerald-500 scale-105 shadow-xl rotate-2' 
                  : 'border-transparent hover:border-emerald-200 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={url} className="w-full h-full object-cover" alt={`Avatar ${i}`} />
              {userStats.avatar === url && (
                <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                  <div className="bg-white rounded-full p-2 shadow-lg">
                    <Check className="w-6 h-6 text-emerald-500" />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        <button
          onClick={onComplete}
          disabled={!userStats.avatar}
          className={`w-full py-5 rounded-[2rem] font-black text-xl flex items-center justify-center space-x-3 transition-all ${
            userStats.avatar 
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:translate-y-[-2px]' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          <span>CONCLUIR PERFIL</span>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default AvatarSelectionScreen;
