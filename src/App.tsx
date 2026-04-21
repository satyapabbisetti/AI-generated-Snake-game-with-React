import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-pink-500/30 overflow-y-auto">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#ff00ff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
        <div className="scanline fixed inset-0 opacity-30"></div>
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 flex flex-col items-center">
        {/* Header */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-4xl flex items-center justify-between mb-12"
        >
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center neon-border-pink">
                <Cpu className="text-pink-400" />
             </div>
             <div>
                <h1 className="text-2xl font-black italic uppercase tracking-tighter neon-text-pink leading-none">
                  Neon Synth
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-pink-400/50 font-mono">System v2.4.0</p>
             </div>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono text-cyan-400/60 uppercase hidden md:flex">
             <div className="flex items-center gap-2">
                <Terminal size={14} />
                <span>Status: Online</span>
             </div>
             <div className="flex items-center gap-2">
                <Radio size={14} />
                <span>Streaming: Active</span>
             </div>
          </div>
        </motion.header>

        {/* Game Area */}
        <section className="w-full flex flex-col lg:flex-row items-start justify-center gap-12 mb-16">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-auto"
          >
            <SnakeGame />
          </motion.div>

          {/* Music Player Panel */}
          <motion.aside
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full max-w-md lg:sticky lg:top-8"
          >
            <div className="mb-6 p-4 glass rounded-xl border-l-2 border-l-cyan-400">
               <h2 className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1">Audio Terminal</h2>
               <p className="text-sm text-gray-400">Control the background soundscape from this module.</p>
            </div>
            <MusicPlayer />
            
            <div className="mt-8 p-4 glass rounded-xl border-l-2 border-l-pink-400">
               <h2 className="text-xs font-bold uppercase tracking-widest text-pink-400 mb-4">Instructions</h2>
               <ul className="space-y-2 text-xs text-gray-400 font-mono">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                    Use Arrow Keys to navigate the snake
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                    Collect Cyan orbs to grow and score
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
                    Don't hit the walls or yourself
                  </li>
               </ul>
            </div>
          </motion.aside>
        </section>

        {/* Footer */}
        <footer className="mt-auto pt-8 border-t border-white/5 w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 uppercase tracking-widest font-mono">
          <p>© 2026 AI Studio - Neon Synth Protocol</p>
          <div className="flex gap-4">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Terminals</span>
            <span className="hover:text-pink-400 cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-white cursor-pointer transition-colors">Settings</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

