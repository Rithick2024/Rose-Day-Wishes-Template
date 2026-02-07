import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface HeroProps {
  onOpenRoses: () => void;
}

export default function Hero({ onOpenRoses }: HeroProps) {
  const [floatingRoses, setFloatingRoses] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const roses = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
    }));
    setFloatingRoses(roses);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-pink-100/20 to-transparent animate-pulse-slow"></div>

        {floatingRoses.map((rose) => (
          <div
            key={rose.id}
            className="absolute text-4xl opacity-30 animate-float"
            style={{
              left: `${rose.left}%`,
              animationDelay: `${rose.delay}s`,
              animationDuration: `${rose.duration}s`,
              top: '-10%',
            }}
          >
            🌹
          </div>
        ))}
      </div>

      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-300/30 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl animate-blob animation-delay-4000"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block mb-6 animate-bounce-slow">
          <Heart className="w-16 h-16 text-rose-500 fill-rose-400" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-fade-in-up">
          Happy Rose Day, My Love 🌹
        </h1>

        <p className="text-lg md:text-2xl text-gray-700 mb-8 leading-relaxed animate-fade-in-up animation-delay-500 font-light">
          Like a rose in bloom, you've colored my world with beauty, grace, and endless love.
          Every moment with you is a petal of joy in the garden of my heart.
        </p>

        <button
          onClick={onOpenRoses}
          className="group relative px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up animation-delay-1000"
        >
          <span className="relative z-10 flex items-center gap-2">
            Open Your Roses
            <Heart className="w-5 h-5 group-hover:animate-pulse" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </section>
  );
}
