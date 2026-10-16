import React from 'react';
import { TrendingUp, TrendingDown, Plus, Gift, Star, Award, CreditCard, History, Check, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CreditsScreen: React.FC = () => {
  const { userStats, changePlan, removePlan, showToast } = useAppContext();
  const currentCredits = userStats.credits;
  const hasPlan = Boolean(userStats.level && userStats.level !== 'Nenhum' && userStats.level !== 'Sem plano');

  const plans = [
    {
      id: 'Básico',
      price: 'R$ 29,90',
      desc: 'Para quem está começando a desapegar.',
      features: ['+50 créditos de bônus na hora', 'Acesso à Comunidade Digital', '1 peça grátis por mês', 'Conversão padrão de créditos', 'Logística via PAC'],
      accent: 'gray'
    },
    {
      id: 'Intermediário',
      price: 'R$ 39,90',
      desc: 'Ideal para renovar o look.',
      features: ['+120 créditos de bônus na hora', 'Todos os benefícios do plano Básico', 'Desconto na troca de peças'],
      accent: 'olive'
    },
    {
      id: 'Premium',
      price: 'R$ 49,90',
      desc: 'O máximo da moda circular.',
      features: ['+250 créditos de bônus na hora', 'Todos os benefícios anteriores', 'Prioridade no atendimento', 'Acesso a marcas famosas', 'Créditos em dobro', 'Logística via Sedex'],
      accent: 'yellow'
    }
  ];

  const transactions = userStats.transactions || [];

  const handleUpgrade = (plan: string) => {
    if (userStats.level === plan) {
      showToast('Você já é membro ' + plan + '!', 'info');
      return;
    }


    setTimeout(() => {
      changePlan(plan);
      showToast(`Plano ${plan} ativado com sucesso! (Modo Simulação)`, 'success');
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header & Balance Card */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="p-8 md:p-12 bg-navy text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest text-white/80">Meu Saldo</span>
            </div>
            <h1 className="text-6xl font-black mb-2">{currentCredits} ₹</h1>
            <p className="text-white/80 font-medium">Créditos ReVeste Clube disponíveis</p>
          </div>

          <div className="mt-12">
            <div className="bg-white/10 px-6 py-4 rounded-2xl border border-white/20 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-white/60 mb-1">Status da Conta</p>
                <div className="flex items-center space-x-2">
                  <Award className={`w-5 h-5 ${userStats.level === 'Premium' ? 'text-yellow-400' : 'text-white'}`} />
                  <span className="text-xl font-bold">{hasPlan ? `Membro ${userStats.level}` : 'Sem plano ativo'}</span>
                </div>
              </div>
              {hasPlan && (
                <button
                  onClick={() => removePlan()}
                  className="px-4 py-2 bg-white/20 hover:bg-red-500/90 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm hover:shadow active:scale-95"
                  title="Ficar sem plano"
                >
                  Remover
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black text-navy">Como funciona?</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: <Plus className="text-olive" />, title: 'Doe Roupas', desc: 'Ganhe créditos por cada peça doada.', bg: 'bg-olive/10' },
              { icon: <Star className="text-purple-600" />, title: 'Seja Ativo', desc: 'Avaliações e engajamento dão bônus.', bg: 'bg-purple-50' },
              { icon: <Gift className="text-blue-600" />, title: 'Convide Amigos', desc: 'Ganhem vantagens juntos.', bg: 'bg-blue-50' },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 rounded-2xl border border-offwhite hover:bg-offwhite transition-all">
                <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center`}>{item.icon}</div>
                <div>
                  <h4 className="font-bold text-navy">{item.title}</h4>
                  <p className="text-xs text-graphite font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Seção de Planos */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-navy">Assine e ganhe mais</h2>
          <p className="text-graphite font-medium">Escolha o plano ideal para o seu ritmo de renovação de guarda-roupa.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-[2.5rem] p-8 border-2 transition-all duration-300 flex flex-col justify-between ${userStats.level === plan.id
                ? 'border-olive shadow-xl shadow-olive/10 scale-105 relative'
                : 'border-gray-100 hover:border-olive/20'
                }`}
            >
              {userStats.level === plan.id && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-olive text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Plano Atual
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-navy">{plan.id}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-black text-olive">{plan.price}</span>
                    <span className="text-graphite/60 font-bold text-sm">/mês</span>
                  </div>
                  <p className="text-graphite text-sm mt-2 font-medium">{plan.desc}</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3 text-sm font-bold text-graphite/80">
                      <div className="w-5 h-5 bg-olive/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-olive" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {userStats.level === plan.id ? (
                <div className="mt-8 flex flex-col gap-2">
                  <div className="w-full py-3 bg-olive/10 text-olive text-center rounded-2xl font-black text-xs uppercase tracking-wider border border-olive/20">
                    ✓ Plano Atual
                  </div>
                  <button
                    onClick={() => removePlan()}
                    className="w-full py-3 bg-offwhite hover:bg-red-50 text-graphite/70 hover:text-red-600 rounded-2xl font-black text-xs uppercase tracking-wider transition-all border border-gray-200 hover:border-red-200 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <X className="w-4 h-4" />
                    Remover
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleUpgrade(plan.id)}
                  className="w-full mt-8 py-4 rounded-2xl font-black text-sm bg-olive text-white shadow-lg shadow-olive/20 hover:bg-olive/90 hover:translate-y-[-2px] transition-all cursor-pointer active:scale-95"
                >
                  ASSINAR AGORA
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Histórico */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-navy flex items-center space-x-3">
            <History className="w-6 h-6 text-olive" />
            <span>Histórico de Atividades</span>
          </h2>
        </div>

        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
          {transactions.length > 0 ? (
            transactions.map((t, i) => (
              <div key={t.id} className={`p-6 flex items-center justify-between ${i < transactions.length - 1 ? 'border-b border-offwhite' : ''}`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.type === 'earned' ? 'bg-olive/10 text-olive' : 'bg-red-50 text-red-600'}`}>
                    {t.type === 'earned' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-bold text-navy">{t.description}</p>
                    <p className="text-xs text-graphite/60 font-bold uppercase tracking-widest">{t.date}</p>
                  </div>
                </div>
                <span className={`text-lg font-black ${t.type === 'earned' ? 'text-olive' : 'text-red-600'}`}>
                  {t.type === 'earned' ? '+' : '-'}{Math.abs(t.amount)} ₹
                </span>
              </div>
            ))
          ) : (
            <div className="p-12 text-center space-y-3">
              <div className="w-16 h-16 bg-offwhite rounded-full flex items-center justify-center mx-auto text-graphite/40">
                <History className="w-8 h-8" />
              </div>
              <p className="text-graphite font-medium">Nenhuma atividade registrada ainda.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreditsScreen;
