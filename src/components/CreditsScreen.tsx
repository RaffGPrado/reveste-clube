import React from 'react';
import { TrendingUp, TrendingDown, Plus, Gift, Star, Award, CreditCard, ArrowRight, History, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CreditsScreen: React.FC = () => {
  const { userStats, changePlan, showToast } = useAppContext();
  const currentCredits = userStats.credits;

  const plans = [
    { 
      id: 'Básico', 
      price: 'R$ 0', 
      desc: 'Para quem está começando a desapegar.',
      features: ['Até 3 trocas/mês', 'Ganha créditos por doação', 'Acesso ao marketplace'],
      accent: 'gray'
    },
    { 
      id: 'Plus', 
      price: 'R$ 29,90', 
      desc: 'Ideal para renovar o look mensalmente.',
      features: ['Trocas ilimitadas', 'Prioridade em peças novas', '+100 créditos bônus'],
      accent: 'emerald'
    },
    { 
      id: 'Premium', 
      price: 'R$ 59,90', 
      desc: 'O máximo da moda circular.',
      features: ['Tudo do Plus', 'Badge de Verificado', 'Curadoria exclusiva', '+250 créditos bônus'],
      accent: 'yellow'
    }
  ];

  const transactions = [
    { id: 1, type: 'earned', amount: 45, description: 'Blusa vintage doada', date: '2 dias atrás' },
    { id: 2, type: 'spent', amount: -60, description: 'Jaqueta jeans trocada', date: '3 dias atrás' },
    { id: 3, type: 'earned', amount: 30, description: 'Bonus membro ' + userStats.level, date: 'Hoje' },
  ];

  const handleUpgrade = (plan: string) => {
    if (userStats.level === plan) {
      showToast('Você já é membro ' + plan + '!', 'info');
      return;
    }
    
    showToast('Obrigado pelo interesse! Por enquanto este site é um protótipo e o pagamento real está inacessível.', 'info');
    
    setTimeout(() => {
      changePlan(plan);
      showToast(`Plano ${plan} ativado com sucesso! (Modo Simulação)`, 'success');
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-20">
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
          
          <div className="mt-12">
            <div className="bg-white/10 px-6 py-4 rounded-2xl border border-white/20">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-200 mb-1">Status da Conta</p>
              <div className="flex items-center space-x-2">
                <Award className={`w-5 h-5 ${userStats.level === 'Premium' ? 'text-yellow-400' : 'text-white'}`} />
                <span className="text-xl font-bold">Membro {userStats.level}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-gray-900">Como funciona?</h2>
            <button className="text-emerald-600 font-bold text-sm">Ver detalhes</button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: <Plus className="text-emerald-600" />, title: 'Doe Roupas', desc: 'Ganhe créditos por cada peça doada.', bg: 'bg-emerald-50' },
              { icon: <Star className="text-purple-600" />, title: 'Seja Ativa', desc: 'Avaliações e engajamento dão bônus.', bg: 'bg-purple-50' },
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

      {/* Seção de Planos */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-gray-900">Assine e ganhe mais</h2>
          <p className="text-gray-500 font-medium">Escolha o plano ideal para o seu ritmo de renovação de guarda-roupa.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`bg-white rounded-[2.5rem] p-8 border-2 transition-all duration-300 flex flex-col justify-between ${
                userStats.level === plan.id 
                  ? 'border-emerald-500 shadow-xl shadow-emerald-50 scale-105 relative' 
                  : 'border-gray-100 hover:border-emerald-200'
              }`}
            >
              {userStats.level === plan.id && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Plano Atual
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{plan.id}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-black text-emerald-600">{plan.price}</span>
                    <span className="text-gray-400 font-bold text-sm">/mês</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-2 font-medium">{plan.desc}</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3 text-sm font-bold text-gray-600">
                      <div className="w-5 h-5 bg-emerald-50 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={userStats.level === plan.id}
                className={`w-full mt-8 py-4 rounded-2xl font-black text-sm transition-all ${
                  userStats.level === plan.id
                    ? 'bg-gray-100 text-gray-400 cursor-default'
                    : 'bg-emerald-600 text-white shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:translate-y-[-2px]'
                }`}
              >
                {userStats.level === plan.id ? 'PLANO ATUAL' : 'ASSINAR AGORA'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-gray-900 flex items-center space-x-3">
            <History className="w-6 h-6 text-emerald-600" />
            <span>Histórico de Atividades</span>
          </h2>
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
        </div>
      </div>
    </div>
  );
};

export default CreditsScreen;
