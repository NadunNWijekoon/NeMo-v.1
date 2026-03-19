import { motion } from 'motion/react';
import { Play, Plus, Sparkles, Clock, Video, Music, Image as ImageIcon } from 'lucide-react';

export default function Home({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <div className="p-6 space-y-8">
      {/* Welcome Section */}
      <section>
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
        >
          Good morning, Creator
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-500 dark:text-gray-400 text-sm"
        >
          What are we making today?
        </motion.p>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
        <QuickActionCard 
          icon={<Plus className="text-white" />} 
          title="New Project" 
          subtitle="Start from scratch"
          color="from-indigo-500 to-purple-500"
          onClick={() => onNavigate('editor')}
        />
        <QuickActionCard 
          icon={<Sparkles className="text-white" />} 
          title="AI Magic" 
          subtitle="Auto-generate"
          color="from-cyan-500 to-blue-500"
          onClick={() => onNavigate('ai')}
        />
      </section>

      {/* AI Suggestions */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Suggestions</h3>
          <button className="text-xs font-medium text-indigo-600 dark:text-indigo-400">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6">
          <SuggestionCard title="Cinematic Vlog" icon={<Video size={20} />} />
          <SuggestionCard title="TikTok Trend" icon={<Music size={20} />} />
          <SuggestionCard title="Photo Animation" icon={<ImageIcon size={20} />} />
        </div>
      </section>

      {/* Recent Projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Projects</h3>
        </div>
        <div className="space-y-4">
          <ProjectCard title="Summer Trip 2026" time="2 hours ago" duration="02:15" />
          <ProjectCard title="Podcast Intro" time="Yesterday" duration="00:30" />
          <ProjectCard title="Product Demo" time="3 days ago" duration="01:45" />
        </div>
      </section>
    </div>
  );
}

function QuickActionCard({ icon, title, subtitle, color, onClick }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`p-4 rounded-3xl bg-gradient-to-br ${color} text-left shadow-lg relative overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-white/20 dark:bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center mb-3 backdrop-blur-md">
        {icon}
      </div>
      <h4 className="text-white font-semibold text-sm">{title}</h4>
      <p className="text-white/80 text-xs mt-1">{subtitle}</p>
    </motion.button>
  );
}

function SuggestionCard({ title, icon }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="min-w-[120px] p-4 rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm flex flex-col items-center justify-center gap-3 cursor-pointer"
    >
      <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
        {icon}
      </div>
      <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">{title}</span>
    </motion.div>
  );
}

function ProjectCard({ title, time, duration }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="p-3 rounded-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm flex items-center gap-4 cursor-pointer"
    >
      <div className="w-16 h-16 rounded-xl bg-gray-200 dark:bg-zinc-800 flex items-center justify-center relative overflow-hidden">
        <Play size={20} className="text-white z-10" />
        <div className="absolute inset-0 bg-black/20" />
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{title}</h4>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
          <Clock size={12} />
          <span>{time}</span>
        </div>
      </div>
      <div className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded-md">
        {duration}
      </div>
    </motion.div>
  );
}
