import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
}

interface PetalAnimationProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function PetalAnimation({ isActive, onComplete }: PetalAnimationProps) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (isActive) {
      const newPetals = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 2,
        rotation: Math.random() * 360,
      }));
      setPetals(newPetals);

      const timer = setTimeout(() => {
        onComplete();
      }, 5000);

      return () => clearTimeout(timer);
    } else {
      setPetals([]);
    }
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute text-3xl animate-fall"
          style={{
            left: `${petal.left}%`,
            top: '-10%',
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            transform: `rotate(${petal.rotation}deg)`,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
}
