import { Heart, Sparkles, Sun, Moon, Star, Smile } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: "Your Smile",
    description: "It lights up my darkest days and makes every moment brighter",
  },
  {
    icon: Sparkles,
    title: "Your Kindness",
    description: "The way you care for everyone around you inspires me daily",
  },
  {
    icon: Sun,
    title: "Your Energy",
    description: "You bring warmth and positivity wherever you go",
  },
  {
    icon: Moon,
    title: "Your Comfort",
    description: "You're my safe haven, my peace in every storm",
  },
  {
    icon: Star,
    title: "Your Dreams",
    description: "The passion with which you chase your dreams motivates me",
  },
  {
    icon: Smile,
    title: "Your Laughter",
    description: "It's the most beautiful melody I've ever heard",
  },
];

export default function ReasonsILoveYou() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-purple-50 via-pink-50 to-rose-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-6xl">💕</div>
        <div className="absolute bottom-20 right-20 text-6xl">💖</div>
        <div className="absolute top-40 right-40 text-6xl">💗</div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
          Reasons I Love You
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          Just a few of the infinite reasons why you're my everything
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-pink-100 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-100/50 to-purple-100/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {reason.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
