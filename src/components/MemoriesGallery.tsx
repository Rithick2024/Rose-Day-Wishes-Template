export default function MemoriesGallery() {
  const memories = [
    {
      color: "from-rose-400 to-pink-500",
      label: "First Date",
      emoji: "🌹",
    },
    {
      color: "from-purple-400 to-pink-400",
      label: "Our Adventures",
      emoji: "🗺️",
    },
    {
      color: "from-pink-400 to-rose-400",
      label: "Cozy Moments",
      emoji: "☕",
    },
    {
      color: "from-rose-500 to-purple-500",
      label: "Sunset Walks",
      emoji: "🌅",
    },
    {
      color: "from-pink-500 to-rose-500",
      label: "Laughter & Joy",
      emoji: "😊",
    },
    {
      color: "from-purple-500 to-pink-500",
      label: "Forever Moments",
      emoji: "💕",
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
          Our Memories
        </h2>
        <p className="text-center text-gray-600 mb-16 text-lg">
          Every moment with you becomes a cherished memory
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {memories.map((memory, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${memory.color} flex items-center justify-center`}>
                <div className="text-6xl md:text-7xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                  {memory.emoji}
                </div>
              </div>

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold text-lg md:text-xl text-center px-4">
                  {memory.label}
                </span>
              </div>

              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
