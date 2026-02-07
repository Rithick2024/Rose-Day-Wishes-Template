import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function FinalMessage() {
  const [showSurprise, setShowSurprise] = useState(false);

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-300/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-300/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className="inline-block mb-8 cursor-pointer group relative"
          onClick={() => setShowSurprise(!showSurprise)}
        >
          <div className="text-8xl md:text-9xl animate-glow-pulse filter drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
            🌹
          </div>

          {showSurprise && (
            <div className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl animate-fade-in whitespace-nowrap">
              <p className="text-rose-600 font-semibold">You make my world bloom! 🌸</p>
            </div>
          )}
        </div>

        <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 bg-clip-text text-transparent leading-tight">
          You Are My Forever Rose
        </h2>

        <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
          In a garden of a million flowers, I'd still pick you every single time.
          Thank you for being the most beautiful part of my life. Here's to countless more
          memories, laughter, and love. Happy Rose Day, my darling! 💖
        </p>

        <div className="flex items-center justify-center gap-2 text-gray-600">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-400 animate-pulse" />
          <span className="text-sm">Forever yours</span>
          <Heart className="w-5 h-5 text-rose-500 fill-rose-400 animate-pulse animation-delay-500" />
        </div>

        <div className="mt-12 text-sm text-gray-500 italic">
          Click the rose above for a surprise 💕
        </div>
      </div>
    </section>
  );
}
