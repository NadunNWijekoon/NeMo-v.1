import { motion } from 'motion/react';
import { Wand2, Type, Image as ImageIcon, Mic, Video, Sparkles, Zap, Scissors } from 'lucide-react';

export default function AITools() {
  return (
    <div className="p-6 space-y-8">
      <header>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <Sparkles className="text-indigo-500" />
          AI Studio
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Supercharge your creativity with NeMo AI.
        </p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <AIToolCard 
          icon={<Type size={24} />} 
          title="Text to Video" 
          description="Generate video from prompts"
          color="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
        />
        <AIToolCard 
          icon={<ImageIcon size={24} />} 
          title="Image to Video" 
          description="Animate static photos"
          color="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
        />
        <AIToolCard 
          icon={<Mic size={24} />} 
          title="Auto Subtitles" 
          description="Whisper AI transcription"
          color="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"
        />
        <AIToolCard 
          icon={<Scissors size={24} />} 
          title="Smart Cut" 
          description="Auto-remove silences"
          color="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
        />
      </div>

      <section>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Zap size={18} className="text-amber-500" />
          Pro Features
        </h3>
        <div className="space-y-3">
          <ProFeatureItem title="AI Voice Cloning" desc="Create voiceovers in your own voice" />
          <ProFeatureItem title="Green Screen AI" desc="Remove background without a green screen" />
          <ProFeatureItem title="Resolution Upscale" desc="Enhance video quality to 4K" />
        </div>
      </section>
    </div>
  );
}

function AIToolCard({ icon, title, description, color }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="p-4 rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm text-left flex flex-col gap-3 group"
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">{description}</p>
      </div>
    </motion.button>
  );
}

function ProFeatureItem({ title, desc }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10 border border-amber-100 dark:border-amber-900/30">
      <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
        <Sparkles size={18} />
      </div>
      <div>
        <h4 className="font-medium text-gray-900 dark:text-white text-sm">{title}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
      </div>
      <button className="ml-auto px-3 py-1.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-semibold rounded-lg">
        Try
      </button>
    </div>
  );
}
