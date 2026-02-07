import { useEffect, useState } from 'react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  emoji: string;
  duration: number;
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let elementId = 0;
    const emojis = ['💕', '💖', '💗', '💝', '🌸', '🌹', '✨'];

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      if (Math.random() > 0.95) {
        const newElement: FloatingElement = {
          id: elementId++,
          x: e.clientX,
          y: e.clientY,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          duration: 2 + Math.random() * 2,
        };

        setElements((prev) => [...prev, newElement]);

        setTimeout(() => {
          setElements((prev) => prev.filter((el) => el.id !== newElement.id));
        }, newElement.duration * 1000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {elements.map((element) => (
        <div
          key={element.id}
          className="absolute text-2xl animate-float-away"
          style={{
            left: `${element.x}px`,
            top: `${element.y}px`,
            animationDuration: `${element.duration}s`,
          }}
        >
          {element.emoji}
        </div>
      ))}
    </div>
  );
}
