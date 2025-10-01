import React, { useState, useRef, useEffect } from 'react';
import Cover from './components/Cover';
import Opening from './components/Opening';
import Details from './components/Details';
import Gallery from './components/Gallery';
import Rsvp from './components/Rsvp';
import Gifts from './components/Gifts';
import Closing from './components/Closing';
import MusicPlayer from './components/MusicPlayer';

const App: React.FC = () => {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
  };

  useEffect(() => {
    if (isInvitationOpen && audioRef.current) {
      // Attempt to play music once the user has interacted with the page
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(error => {
        // Autoplay was prevented by the browser.
        console.log("Autoplay prevented. User will need to manually start the music.", error);
        setIsMusicPlaying(false);
      });
    }
  }, [isInvitationOpen]);


  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        // FIX: Corrected typo from `audio` to `audioRef` to reference the audio element.
        audioRef.current.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };
  
  // A gentle, royalty-free romantic islamic-style track placeholder
  const musicUrl = "https://cdn.pixabay.com/download/audio/2022/11/22/audio_e6a2ce93b1.mp3";

  return (
    <div className="font-sans antialiased bg-base-white text-dark-green min-h-screen">
      <audio ref={audioRef} src={musicUrl} loop />
      
      {!isInvitationOpen ? (
        <Cover onOpen={handleOpenInvitation} />
      ) : (
        <main className="opacity-0 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
          <Opening />
          <Details />
          <Gallery />
          <Rsvp />
          <Gifts />
          <Closing />
          <MusicPlayer isPlaying={isMusicPlaying} onToggle={toggleMusic} />
        </main>
      )}
    </div>
  );
};

export default App;