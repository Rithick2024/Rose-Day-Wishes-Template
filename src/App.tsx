import { useState } from 'react';
import Hero from './components/Hero';
import ReasonsILoveYou from './components/ReasonsILoveYou';
import MemoriesGallery from './components/MemoriesGallery';
import FinalMessage from './components/FinalMessage';
import MusicPlayer from './components/MusicPlayer';
import LoveNote from './components/LoveNote';
import FloatingElements from './components/FloatingElements';
import PetalAnimation from './components/PetalAnimation';

function App() {
  const [showPetals, setShowPetals] = useState(false);
  const [showLoveNote, setShowLoveNote] = useState(false);

  const handleOpenRoses = () => {
    setShowPetals(true);
    setTimeout(() => {
      setShowLoveNote(true);
    }, 1000);
  };

  return (
    <div className="relative">
      <FloatingElements />
      <PetalAnimation
        isActive={showPetals}
        onComplete={() => setShowPetals(false)}
      />
      <LoveNote
        isOpen={showLoveNote}
        onClose={() => setShowLoveNote(false)}
      />
      <MusicPlayer />

      <Hero onOpenRoses={handleOpenRoses} />
      <ReasonsILoveYou />
      <MemoriesGallery />
      <FinalMessage />
    </div>
  );
}

export default App;
