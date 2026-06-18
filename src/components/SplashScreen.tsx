import React from 'react';
import fullLogo from '../assets/full_logo.jpg';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-[1000]">
      <div className="animate-splash">
        <img src={fullLogo} className="w-64 h-64 rounded-[3rem] shadow-2xl border-4 border-white/20 object-cover" alt="ReVeste Clube" />
      </div>
    </div>
  );
};

export default SplashScreen;
