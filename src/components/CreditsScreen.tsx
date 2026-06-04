import React from 'react';
import { TrendingUp, TrendingDown, Plus, Gift, Star, Award, CreditCard, ArrowRight, History } from 'lucide-react';

const CreditsScreen: React.FC = () => {
  const currentCredits = 180;

  const transactions = [
    { id: 1, type: 'earned', amount: 45, description: 'Blusa vintage doada', date: '2 dias atrás' },
    { id: 2, type: 'spent', amount: -60, description: 'Jaqueta jeans trocada', date: '3 dias atrás' },
    { id: 3, type: 'earned', amount: 30, description: 'Bonus membro Premium', date: '5 dias atrás' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Balance Card */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-12 bg-emerald-600 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest text-emerald-100">Meu Saldo</span>
            </div>
            <h1 className="text-6xl font-black mb-2">{currentCredits} ₹</h1>
            <p className="text-emerald-100 font-medium">Créditos ReVeSte disponíveis</p>
          </div>
          
          <div className="mt-12 flex space-x-3">
            <button className="flex-1 bg-white text-emerald-600 py-4 rounded-2xl font-black text-sm flex items-center justify-center space-x-2 hover:bg-emerald-50 transition-colors shadow-lg">
              <Plus className="w-4 h-4" />
              <span>DOAR E GANHAR</span>
            </button>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-900">Como funciona?</h2>
            <button className="text-emerald-600 font-bold text-sm">Ver detalhes</button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: <Plus className="text-emerald-600" />, title: 'Doe Roupas', desc: 'Ganhe até 50 créditos por peça.', bg: 'bg-emerald-50' },
              { icon: <Star className="text-purple-600" />, title: 'Seja Ativa', desc: 'Avaliações 5 estrelas dão bônus.', bg: 'bg-purple-50' },
              { icon: <Gift className="text-blue-600" />, title: 'Convide Amigos', desc: '20 créditos por indicação.', bg: 'bg-blue-50' },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center`}>{item.icon}</div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions and Plans Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Histórico */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-gray-900 flex items-center space-x-3">
              <History className="w-6 h-6 text-emerald-600" />
              <span>Histórico de Atividades</span>
            </h2>
            <button className="text-sm font-bold text-gray-400 hover:text-emerald-600 transition-colors">Exportar PDF</button>
          </div>

          <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
            {transactions.map((t, i) => (
              <div key={t.id} className={`p-6 flex items-center justify-between ${i < transactions.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.type === 'earned' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                    {t.type === 'earned' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{t.description}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{t.date}</p>
                  </div>
                </div>
                <span className={`text-lg font-black ${t.type === 'earned' ? 'text-emerald-600' : 'text-red-600'}`}>
                  {t.amount > 0 ? '+' : ''}{t.amount} ₹
                </span>
              </div>
            ))}
            <button className="w-full py-4 bg-gray-50 text-gray-500 font-bold text-sm hover:bg-gray-100 transition-colors">VER HISTÓRICO COMPLETO</button>
          </div>
        </div>

        {/* Upgrade Plan Side Card */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-gray-900 flex items-center space-x-3">
            <Award className="w-6 h-6 text-yellow-500" />
            <span>Membro Premium</span>
          </h2>
          
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10 space-y-6">
              <div className="flex justify-between items-start">
                <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-yellow-500/30">Plano Atual</span>
                <Award className="w-8 h-8 text-yellow-500" />
              </div>
              
              <div>
                <h3 className="text-3xl font-black mb-2">Plano Premium</h3>
                <p className="text-gray-400 font-medium text-sm">Você está aproveitando o máximo da ReVeSte!</p>
              </div>

              <ul className="space-y-3">
                {['Trocas Ilimitadas', 'Badge Exclusiva', 'Acesso Antecipado'].map((f, i) => (
                  <li key={i} className="flex items-center space-x-2 text-sm font-bold text-gray-300">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 bg-white text-gray-900 rounded-2xl font-black text-sm flex items-center justify-center space-x-2 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                <span>VER OUTROS PLANOS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            {/* Decoração de fundo */}
            <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreditsScreen;
