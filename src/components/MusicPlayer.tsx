import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music as MusicIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    artist: 'SynthWave AI',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_783ed5a051.mp3',
    cover: 'https://picsum.photos/seed/synth1/400/400'
  },
  {
    id: '2',
    title: 'Cyber City',
    artist: 'Digital Dreamer',
    url: 'https://cdn.pixabay.com/audio/2022/10/14/audio_3d3f982ea1.mp3',
    cover: 'https://picsum.photos/seed/synth2/400/400'
  },
  {
    id: '3',
    title: 'Retro Pulse',
    artist: 'Wave Runner',
    url: 'https://cdn.pixabay.com/audio/2021/11/25/audio_91b123689b.mp3',
    cover: 'https://picsum.photos/seed/synth3/400/400'
  }
];

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="glass p-6 rounded-2xl w-full max-w-md mx-auto neon-border-cyan">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-6">
        <motion.div
          key={currentTrack.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0"
        >
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <MusicIcon className="text-cyan-400 w-8 h-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              </motion.div>
            </div>
          )}
        </motion.div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold truncate neon-text-cyan">{currentTrack.title}</h3>
          <p className="text-sm text-gray-400 truncate uppercase tracking-widest">{currentTrack.artist}</p>
          
          <div className="mt-4 flex items-center gap-4">
            <button onClick={prevTrack} className="hover:text-cyan-400 transition-colors">
              <SkipBack fill="currentColor" size={24} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center hover:bg-cyan-400/20 transition-all neon-border-cyan"
            >
              {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={nextTrack} className="hover:text-cyan-400 transition-colors">
              <SkipForward fill="currentColor" size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-cyan-400"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', damping: 20 }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[10px] uppercase font-mono text-cyan-400/60">
          <span>00:00</span>
          <Volume2 size={12} />
          <span>SYNTH_MOD_01</span>
        </div>
      </div>
    </div>
  );
}
