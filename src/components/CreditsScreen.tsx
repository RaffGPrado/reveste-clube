import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Plus, Gift, Star, Award, CreditCard, History, Check, X, HelpCircle, Sparkles, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CreditsScreen: React.FC = () => {
  const { userStats, changePlan, removePlan, showToast, setCurrentScreen } = useAppContext();
  const currentCredits = userStats.credits;
  const hasPlan = Boolean(userStats.level && userStats.level !== 'Nenhum' && userStats.level !== 'Sem plano');
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const plans = [
    {
      id: 'Básico',
      price: 'R$ 29,90',
      desc: 'Para quem está começando a desapegar.',
      features: ['+50 ReVeste Coins de bônus na hora', 'Acesso à Comunidade Digital', '1 peça grátis por mês', 'Conversão padrão de ReVeste Coins', 'Logística via PAC'],
      accent: 'gray'
    },
    {
      id: 'Intermediário',
      price: 'R$ 39,90',
      desc: 'Ideal para renovar o look.',
      features: ['+120 ReVeste Coins de bônus na hora', 'Todos os benefícios do plano Básico', 'Desconto na troca de peças'],
      accent: 'olive'
    },
    {
      id: 'Premium',
      price: 'R$ 49,90',
      desc: 'O máximo da moda circular.',
      features: ['+250 ReVeste Coins de bônus na hora', 'Todos os benefícios anteriores', 'Prioridade no atendimento', 'Acesso a marcas famosas', 'ReVeste Coins em dobro', 'Logística via Sedex'],
      accent: 'yellow'
    }
  ];

  const specialPlans = [
    {
      id: 'Fit',
      tagline: 'Perda ou ganho de peso',
      price: 'R$ 44,90',
      desc: 'Ideal para fases de transformação física, garantindo roupas no caimento certo sem gastar fortunas renovando o guarda-roupa.',
      features: [
        '+180 ReVeste Coins de bônus na hora',
        'Trocas ilimitadas de numeração e tamanho',
        'Devolução facilitada caso a peça não vista bem',
        'Consultoria expressa de caimento e modelagem'
      ],
      accent: 'olive'
    },
    {
      id: 'Maternidade',
      tagline: 'Gravidez e amamentação',
      price: 'R$ 44,90',
      desc: 'Acompanhe todas as fases da gestação e pós-parto com roupas confortáveis e funcionais que se adaptam ao seu momento.',
      features: [
        '+180 ReVeste Coins de bônus na hora',
        'Peças adaptáveis para gestantes e lactantes',
        'Renovação expressa por trimestre gestacional',
        'Prioridade no envio de roupas adaptadas'
      ],
      accent: 'olive'
    },
    {
      id: 'Transição',
      tagline: 'Troca de estilo frequente',
      price: 'R$ 44,90',
      desc: 'Para quem está mudando de carreira, rotina ou quer experimentar novas estéticas sem compromisso financeiro pesado.',
      features: [
        '+180 ReVeste Coins de bônus na hora',
        'Troca de estilo frequente e sem carência',
        'Acesso prioritário a desapegos de tendência',
        'Curadoria personalizada de combinações'
      ],
      accent: 'olive'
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
    }, 1000);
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
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h1 className="text-6xl font-black">{currentCredits}</h1>
              <span className="text-2xl font-black text-white/90">ReVeste Coins</span>
              <button
                type="button"
                onClick={() => setIsHelpModalOpen(true)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105 active:scale-95"
                title="O que são ReVeste Coins? Clique para saber mais"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
            <p className="text-white/80 font-medium">ReVeste Coins disponíveis na sua carteira</p>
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
              { icon: <Plus className="text-olive" />, title: 'Doe Roupas', desc: 'Ganhe ReVeste Coins por cada peça doada.', bg: 'bg-olive/10' },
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

      {/* Seção de Planos Especiais */}
      <div className="bg-[#1c3829]/10 border-2 border-olive/30 rounded-[3rem] p-8 md:p-12 space-y-8 relative overflow-hidden shadow-sm">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 bg-olive text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Planos Especiais</span>
          </div>
          <h2 className="text-3xl font-black text-navy">Planos Especiais</h2>
          <p className="text-graphite font-medium">
            Desenvolvidos para fases únicas da sua vida: perda ou ganho de peso, maternidade ou transição de estilo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specialPlans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-[2.5rem] p-8 border-2 transition-all duration-300 flex flex-col justify-between ${userStats.level === plan.id
                ? 'border-olive shadow-xl shadow-olive/15 scale-105 relative'
                : 'border-olive/20 hover:border-olive/50 shadow-sm'
                }`}
            >
              {userStats.level === plan.id && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-olive text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">
                  Plano Atual
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-2xl font-black text-navy">{plan.id}</h3>
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-olive/10 text-olive rounded-full">
                      {plan.tagline}
                    </span>
                  </div>
                  <div className="flex items-baseline space-x-1 mt-2">
                    <span className="text-3xl font-black text-olive">{plan.price}</span>
                    <span className="text-graphite/60 font-bold text-sm">/mês</span>
                  </div>
                  <p className="text-graphite text-sm mt-3 font-medium leading-relaxed">{plan.desc}</p>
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
                  {t.type === 'earned' ? '+' : '-'}{Math.abs(t.amount)} ReVeste Coins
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

      {/* Modal O que são ReVeste Coins */}
      {isHelpModalOpen && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 shadow-2xl">
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-gray-100 flex justify-between items-center bg-offwhite/50 shrink-0">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-olive/10 text-olive rounded-2xl flex items-center justify-center shadow-xs">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl font-black text-navy leading-tight">
                    Conheça a ReVeste Coin
                  </h2>
                  <p className="text-xs text-olive font-bold uppercase tracking-wider">
                    A moeda que transforma seu guarda-roupa!
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsHelpModalOpen(false)} 
                className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                title="Fechar"
              >
                <X className="w-6 h-6 text-graphite/40" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 md:p-8 space-y-6 overflow-y-auto">
              {/* Intro Banner */}
              <div className="p-6 bg-olive/5 rounded-3xl border border-olive/20 space-y-3 font-medium text-graphite">
                <p className="text-sm md:text-base leading-relaxed">
                  Sabe aquela blusinha incrível que você usou apenas duas vezes e agora está esquecida no fundo do armário? No <span className="font-black text-navy">ReVeste Clube</span>, ela vale dinheiro. Ou melhor, ela vale <span className="font-black text-olive">ReVeste Coins</span>!
                </p>
                <p className="text-sm md:text-base leading-relaxed">
                  A <span className="font-black text-navy">ReVeste Coin (RC$)</span> é a moeda virtual exclusiva da nossa comunidade. Com ela, renovar seus looks fica muito mais inteligente, sustentável e fácil.
                </p>
              </div>

              {/* Ciclo Mágico em 3 Passos */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-graphite/50 uppercase tracking-widest">
                  Veja como funciona o nosso ciclo mágico em 3 passos simples:
                </h3>

                <div className="space-y-3">
                  {/* Passo 1 */}
                  <div className="p-4 md:p-5 rounded-2xl bg-offwhite border border-gray-100 flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-olive text-white flex items-center justify-center font-black text-sm shrink-0 shadow-sm">
                      1
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-black text-navy text-sm md:text-base">1. Desapegue e Encha sua Carteira</h4>
                      <p className="text-xs md:text-sm text-graphite/80 leading-relaxed font-medium">
                        Envie para nós aquelas peças em ótimo estado que não fazem mais o seu estilo. Nossa equipe de curadoria fará uma avaliação justa baseada na marca, na qualidade e na tendência da roupa. Assim que a peça for aprovada e higienizada, o valor dela é depositado em ReVeste Coins diretamente na sua carteira digital!
                      </p>
                    </div>
                  </div>

                  {/* Passo 2 */}
                  <div className="p-4 md:p-5 rounded-2xl bg-offwhite border border-gray-100 flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-olive text-white flex items-center justify-center font-black text-sm shrink-0 shadow-sm">
                      2
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-black text-navy text-sm md:text-base">2. Escolha seus Novos Favoritos</h4>
                      <p className="text-xs md:text-sm text-graphite/80 leading-relaxed font-medium">
                        Com o saldo na sua carteira, é hora da parte divertida! Navegue pelo nosso catálogo exclusivo e use suas ReVeste Coins para resgatar os looks incríveis que outras usuárias enviaram. É moda circular na prática: você paga com suas roupas antigas!
                      </p>
                    </div>
                  </div>

                  {/* Passo 3 */}
                  <div className="p-4 md:p-5 rounded-2xl bg-offwhite border border-gray-100 flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-olive text-white flex items-center justify-center font-black text-sm shrink-0 shadow-sm">
                      3
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-black text-navy text-sm md:text-base">3. Faltou Saldo? A gente resolve na hora!</h4>
                      <p className="text-xs md:text-sm text-graphite/80 leading-relaxed font-medium">
                        Achou um vestido maravilhoso que custa 100 RC$, mas você só tem 80 RC$ na sua carteira digital? Não precisa deixar a peça escapar! No ReVeste Clube, você pode comprar as ReVeste Coins que faltam diretamente pelo site via PIX ou Cartão de Crédito. Você completa o seu saldo na hora, finaliza o pedido e garante o seu look novo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Por que você vai amar */}
              <div className="p-6 bg-offwhite rounded-3xl border border-gray-100 space-y-3">
                <h3 className="font-black text-navy text-sm md:text-base flex items-center gap-2">
                  <Star className="w-4 h-4 text-olive fill-olive" />
                  <span>Por que você vai amar a ReVeste Coin?</span>
                </h3>
                <ul className="space-y-2.5 text-xs md:text-sm text-graphite font-medium">
                  <li className="flex items-start gap-2.5">
                    <span className="text-olive font-black">•</span>
                    <span><strong className="text-navy font-bold">É Justo:</strong> Suas peças de qualidade são valorizadas de verdade, sem a burocracia dos brechós tradicionais.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-olive font-black">•</span>
                    <span><strong className="text-navy font-bold">É Flexível:</strong> Você usa seu saldo quando quiser ou compra moedas extras para não perder oportunidades.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-olive font-black">•</span>
                    <span><strong className="text-navy font-bold">É Sustentável:</strong> Cada ReVeste Coin movimentada significa menos lixo têxtil no planeta e mais água economizada!</span>
                  </li>
                </ul>
              </div>

              {/* CTA final */}
              <div className="pt-2 text-center space-y-4">
                <p className="text-sm font-black text-navy">
                  Pronta para transformar seu armário em um cofrinho da moda?
                </p>
                <button
                  onClick={() => {
                    setIsHelpModalOpen(false);
                    setCurrentScreen('profile');
                    showToast('Abra a opção "Desapegar Peça" no seu perfil para enviar roupas e ganhar ReVeste Coins!', 'info');
                  }}
                  className="w-full bg-olive text-white py-4 px-6 rounded-2xl font-black text-sm md:text-base shadow-lg shadow-olive/20 hover:bg-olive/90 hover:scale-[1.01] active:scale-100 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Quero enviar minhas peças e ganhar ReVeste Coins</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreditsScreen;
