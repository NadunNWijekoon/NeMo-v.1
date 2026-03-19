import { motion } from 'motion/react';
import { Settings, User, Cloud, Shield, CreditCard, LogOut, ChevronRight, Crown } from 'lucide-react';

export default function Profile() {
  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Profile</h2>
        <button className="p-2 rounded-full bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm text-gray-600 dark:text-gray-400">
          <Settings size={20} />
        </button>
      </header>

      {/* User Info */}
      <section className="flex items-center gap-4 p-4 rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
          N
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            Nadun W.
            <Crown size={16} className="text-amber-500" />
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Pro Member</p>
        </div>
      </section>

      {/* Storage */}
      <section className="p-5 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-white/10 rounded-full mix-blend-overlay blur-xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Cloud size={20} />
              <span className="font-semibold">Cloud Storage</span>
            </div>
            <span className="text-sm font-medium">45 GB / 100 GB</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden mt-4">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '45%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Settings List */}
      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 px-2">Account Settings</h3>
        <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm">
          <SettingItem icon={<User size={20} />} label="Personal Information" />
          <SettingItem icon={<Shield size={20} />} label="Security & Privacy" />
          <SettingItem icon={<CreditCard size={20} />} label="Subscription" />
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 px-2">Preferences</h3>
        <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-3xl overflow-hidden shadow-sm">
          <SettingItem icon={<Settings size={20} />} label="App Settings" />
          <SettingItem icon={<LogOut size={20} className="text-red-500" />} label="Log Out" textColor="text-red-500" hideArrow />
        </div>
      </section>
    </div>
  );
}

function SettingItem({ icon, label, textColor = "text-gray-700 dark:text-gray-300", hideArrow = false }: any) {
  return (
    <button className="w-full flex items-center justify-between p-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors border-b border-white/20 dark:border-white/5 last:border-0">
      <div className={`flex items-center gap-3 ${textColor}`}>
        {icon}
        <span className="font-medium text-sm">{label}</span>
      </div>
      {!hideArrow && <ChevronRight size={18} className="text-gray-400" />}
    </button>
  );
}
