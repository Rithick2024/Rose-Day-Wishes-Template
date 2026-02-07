import { X } from 'lucide-react';

interface LoveNoteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoveNote({ isOpen, onClose }: LoveNoteProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl shadow-2xl max-w-2xl w-full p-8 md:p-12 transform animate-scale-in border-4 border-pink-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-md"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-block text-6xl mb-4 animate-bounce-slow">💌</div>
          <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-4">
            A Love Note For You
          </h3>
        </div>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p className="text-lg">My Dearest Love,</p>

          <p>
            Words can never fully capture what you mean to me, but on this special Rose Day,
            I want you to know that you are the most precious gift life has given me.
          </p>

          <p>
            Like a rose, you bring beauty to my world. Your presence is my comfort,
            your smile is my joy, and your love is my greatest treasure. Every day with
            you feels like a celebration of life itself.
          </p>

          <p>
            Thank you for being you – for your kindness, your strength, your laughter,
            and the countless ways you make my life better. You inspire me to be better,
            to dream bigger, and to love deeper.
          </p>

          <p className="text-lg font-semibold text-rose-600">
            I love you more than words can say, today and always. 🌹
          </p>

          <p className="text-right italic text-gray-600 mt-8">
            Forever yours,<br />
            With all my heart 💕
          </p>
        </div>
      </div>
    </div>
  );
}
