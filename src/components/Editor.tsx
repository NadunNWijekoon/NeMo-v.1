import { useState, ReactNode } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Scissors, Layers, Wand2, Type, Music, Settings2, Undo2, Redo2, Download, Video } from 'lucide-react';

export default function Editor() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-zinc-950">
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 py-3 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border-b border-white/20 dark:border-white/5 z-10">
        <div className="flex gap-2">
          <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400">
            <Undo2 size={18} />
          </button>
          <button className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-gray-600 dark:text-gray-400">
            <Redo2 size={18} />
          </button>
        </div>
        <div className="text-sm font-semibold text-gray-900 dark:text-white">Project_01.mp4</div>
        <button className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-md transition-colors">
          <Download size={14} />
          Export
        </button>
      </div>

      {/* Preview Area */}
      <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
        {/* Placeholder for video preview */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20" />
        <div className="text-white/50 flex flex-col items-center gap-2">
          <Video size={48} />
          <span className="text-sm font-medium">Live Preview</span>
        </div>
        
        {/* Floating AI Assistant Button */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-4 right-4 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center gap-2 text-white shadow-xl"
        >
          <Wand2 size={16} className="text-cyan-400" />
          <span className="text-xs font-medium">Auto-Edit</span>
        </motion.button>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-col px-4 py-3 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-white/20 dark:border-white/5 z-10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400">00:12.4</span>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
              <SkipBack size={20} />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:bg-indigo-700 transition-colors"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
            </button>
            <button className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400">
              <SkipForward size={20} />
            </button>
          </div>
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400">01:45.0</span>
        </div>
      </div>

      {/* Timeline Area */}
      <div className="h-48 bg-gray-100 dark:bg-zinc-950 border-t border-gray-200 dark:border-zinc-800 relative overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-4 py-2 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 overflow-x-auto scrollbar-hide">
          <ToolButton icon={<Scissors size={16} />} label="Split" />
          <ToolButton icon={<Type size={16} />} label="Text" />
          <ToolButton icon={<Music size={16} />} label="Audio" />
          <ToolButton icon={<Layers size={16} />} label="Overlay" />
          <ToolButton icon={<Settings2 size={16} />} label="Adjust" />
          <div className="w-px h-4 bg-gray-300 dark:bg-zinc-700 mx-1" />
          <ToolButton icon={<Wand2 size={16} className="text-purple-500" />} label="AI Enhance" />
        </div>

        {/* Tracks */}
        <div className="flex-1 relative overflow-y-auto overflow-x-hidden p-2 space-y-1">
          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-20"
            style={{ left: `${progress}%` }}
          >
            <div className="absolute -top-1 -left-1.5 w-3.5 h-3.5 bg-red-500 rounded-full shadow-sm" />
          </div>

          {/* Video Track */}
          <div className="h-12 bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center px-2 relative overflow-hidden border border-gray-300 dark:border-zinc-700">
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-black/5 dark:bg-white/5 flex items-center justify-center border-r border-gray-300 dark:border-zinc-700 z-10">
              <Video size={14} className="text-gray-500" />
            </div>
            <div className="ml-8 flex gap-1 h-full py-1 w-full">
              <div className="h-full bg-indigo-400/50 dark:bg-indigo-600/50 rounded-md border border-indigo-500/50 w-1/3" />
              <div className="h-full bg-indigo-400/50 dark:bg-indigo-600/50 rounded-md border border-indigo-500/50 w-1/2" />
            </div>
          </div>

          {/* Audio Track */}
          <div className="h-10 bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center px-2 relative overflow-hidden border border-gray-300 dark:border-zinc-700">
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-black/5 dark:bg-white/5 flex items-center justify-center border-r border-gray-300 dark:border-zinc-700 z-10">
              <Music size={14} className="text-gray-500" />
            </div>
            <div className="ml-8 flex gap-1 h-full py-1 w-full">
              <div className="h-full bg-emerald-400/50 dark:bg-emerald-600/50 rounded-md border border-emerald-500/50 w-full flex items-center justify-center overflow-hidden">
                {/* Simulated waveform */}
                <div className="w-full h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjEwIj48cmVjdCB3aWR0aD0iMiIgaGVpZ2h0PSIxMCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjMiLz48L3N2Zz4=')] opacity-50" />
              </div>
            </div>
          </div>

          {/* Text Track */}
          <div className="h-8 bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center px-2 relative overflow-hidden border border-gray-300 dark:border-zinc-700">
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-black/5 dark:bg-white/5 flex items-center justify-center border-r border-gray-300 dark:border-zinc-700 z-10">
              <Type size={14} className="text-gray-500" />
            </div>
            <div className="ml-8 flex gap-1 h-full py-1 w-full relative">
              <div className="absolute left-[20%] h-full bg-amber-400/50 dark:bg-amber-600/50 rounded-md border border-amber-500/50 w-1/4 flex items-center px-2">
                <span className="text-[10px] font-medium text-amber-900 dark:text-amber-100 truncate">Auto Captions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToolButton({ icon, label }: { icon: ReactNode, label: string }) {
  return (
    <button className="flex flex-col items-center gap-1 p-1.5 min-w-[56px] rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
      <div className="text-gray-700 dark:text-gray-300">{icon}</div>
      <span className="text-[10px] font-medium text-gray-600 dark:text-gray-400">{label}</span>
    </button>
  );
}
