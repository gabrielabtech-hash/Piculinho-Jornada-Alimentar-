import React, { useState } from 'react';
import { audioSynth } from '../audio';
import { Sparkles, Heart, Apple } from 'lucide-react';

interface SplashProps {
  onStart: () => void;
}

export default function Splash({ onStart }: SplashProps) {
  const [clicked, setClicked] = useState(false);

  const handleStart = () => {
    setClicked(true);
    audioSynth.unlock();
    // Play Mario power up sound on launch
    audioSynth.playPowerup();
    audioSynth.playSoftChirp('Olá amiguinho! Bem vindo ao Piculinho!');
    setTimeout(() => {
      onStart();
    }, 1200);
  };

  return (
    <div 
      id="splash-screen" 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-radial from-amber-100 via-orange-50 to-rose-100 overflow-hidden select-none"
    >
      {/* Decorative bubbles */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-yellow-300 rounded-full opacity-40 blur-sm animate-bounce" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-rose-300 rounded-full opacity-30 blur-sm animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-emerald-300 rounded-full opacity-30 blur-sm" />
      <div className="absolute bottom-1/4 left-1/3 w-28 h-28 bg-sky-300 rounded-full opacity-30 blur-sm" />

      <div className="text-center max-w-md w-full z-10 coordinate-fade-in">
        {/* Animated cute logo icon */}
        <div className="relative mx-auto w-36 h-36 mb-6 flex items-center justify-center bg-white rounded-full shadow-lg border-8 border-yellow-300 animate-wiggle">
          <span className="text-7xl animate-bounce">🍎</span>
          <div className="absolute -top-2 -right-2 bg-rose-400 text-white rounded-full p-2 text-xs font-bold shadow-md">
            ABA & VB-MAPP
          </div>
        </div>

        {/* Playful, chunky kids display text */}
        <h1 className="text-6xl font-black text-rose-500 tracking-tight drop-shadow-[0_4px_0_rgba(253,224,71,1)] select-none">
          piculinho
        </h1>
        
        <p className="mt-4 text-emerald-800 font-medium text-lg px-4 select-none">
          Uma jornada de sabores, sorrisos e amor sem pressão. 🧸✨
        </p>

        {/* Sensory support reminder */}
        <div className="mt-8 bg-white/75 backdrop-blur-xs py-3 px-5 rounded-3xl inline-flex items-center gap-2 border border-orange-200 text-amber-900 shadow-xs font-semibold text-xs">
          <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
          <span>Desenvolvido para crianças de 2 a 10 anos e autismo</span>
        </div>

        {/* Massive clickable bubble button */}
        <div className="mt-12">
          <button
            id="start-button"
            onClick={handleStart}
            disabled={clicked}
            className={`w-full py-5 px-8 rounded-full text-2xl font-black text-white shadow-xl transform active:scale-95 transition-all duration-300 border-b-8 ${
              clicked 
                ? 'bg-emerald-400 border-emerald-600 translate-y-2' 
                : 'bg-rose-500 border-rose-700 hover:bg-rose-600 animate-pulse'
            }`}
          >
            {clicked ? 'Entrando com Alegria... 🌈' : 'Toque Aqui para Brincar! 🌟'}
          </button>
        </div>

        {/* Subtext */}
        <div className="mt-6 text-gray-400 text-xs flex justify-center items-center gap-1 select-none font-medium">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
          <span>Espaço seguro para autismo e seletividade alimentar</span>
        </div>
      </div>
    </div>
  );
}
