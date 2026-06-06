import React, { useState } from 'react';
import { ChevronRight, Recycle, Heart, Coins, Users, ArrowRight } from 'lucide-react';
import fullLogo from '../assets/full_logo.jpg';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: fullLogo,
      title: "Seja ReVeSte",
      description: "Transforme peças que você não usa mais em créditos para novas descobertas. É moda circular na prática.",
      color: "bg-emerald-50",
      accent: "text-emerald-600"
    },
    {
      icon: <Coins className="w-16 h-16 md:w-20 md:h-20 text-yellow-500" />,
      title: "Ganhe créditos",
      description: "Cada peça doada te rende créditos. Quanto melhor o estado da peça, mais você ganha para trocar.",
      color: "bg-yellow-50",
      accent: "text-yellow-600"
    },
    {
      icon: <Heart className="w-16 h-16 md:w-20 md:h-20 text-pink-500" />,
      title: "Encontre tesouros",
      description: "Descubra peças únicas de outros membros e renove seu closet de forma consciente e barata.",
      color: "bg-pink-50",
      accent: "text-pink-600"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 md:p-12">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Lado Esquerdo - Imagem/Ilustração Adaptativa */}
        <div className={`relative aspect-square rounded-[3rem] ${slides[currentSlide].color} flex items-center justify-center transition-colors duration-500 overflow-hidden group`}>
          <div className="w-full h-full p-8 transform group-hover:scale-110 transition-transform duration-700 flex items-center justify-center">
            {slides[currentSlide].image ? (
              <img src={slides[currentSlide].image} className="w-full h-full object-cover rounded-3xl shadow-xl" alt="ReVeSte Brand" />
            ) : (
              slides[currentSlide].icon
            )}
          </div>
          {/* Decoração Flutuante */}
          <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-white shadow-sm animate-bounce"></div>
          <div className="absolute bottom-20 right-10 w-6 h-6 rounded-full bg-white shadow-sm animate-pulse"></div>
        </div>

        {/* Lado Direito - Texto e Controles */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black">R</span>
              </div>
              <span className="text-xl font-black text-emerald-600 tracking-tighter">ReVeSte</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              {slides[currentSlide].title}
            </h1>
            
            <p className="text-xl text-gray-500 font-medium leading-relaxed">
              {slides[currentSlide].description}
            </p>
          </div>

          {/* Dots e Botão */}
          <div className="space-y-6 pt-4">
            <div className="flex space-x-3">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? `w-12 ${slides[currentSlide].accent.replace('text', 'bg')}` : 'w-2 bg-gray-200'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={nextSlide}
                className="flex-1 bg-gray-900 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 hover:bg-emerald-600 transition-all group"
              >
                <span>{currentSlide === slides.length - 1 ? 'COMEÇAR AGORA' : 'PRÓXIMO PASSO'}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              {currentSlide < slides.length - 1 && (
                <button 
                  onClick={onComplete}
                  className="px-8 py-5 text-gray-400 font-black hover:text-gray-600 transition-colors"
                >
                  PULAR
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Minimalista */}
      <footer className="fixed bottom-8 text-center">
        <p className="text-xs font-black text-gray-300 uppercase tracking-[0.2em]">Sustentabilidade • Estilo • Comunidade</p>
      </footer>
    </div>
  );
};

export default OnboardingScreen;
