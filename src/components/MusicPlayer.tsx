import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer() {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-fade-in">
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="group relative w-14 h-14 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border-2 border-pink-200 hover:border-pink-400 transform hover:scale-110"
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-gray-600 group-hover:text-rose-500 transition-colors" />
        ) : (
          <Volume2 className="w-6 h-6 text-rose-500 animate-pulse" />
        )}

        <div className="absolute -top-12 right-0 bg-gray-800 text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          {isMuted ? 'Enable music' : 'Disable music'}
        </div>
      </button>
    </div>
  );
}
