/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home as HomeIcon, Scissors, Wand2, User, Moon, Sun } from 'lucide-react';

import Home from './components/Home';
import Editor from './components/Editor';
import AITools from './components/AITools';
import Profile from './components/Profile';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onNavigate={setActiveTab} />;
      case 'editor':
        return <Editor />;
      case 'ai':
        return <AITools />;
      case 'profile':
        return <Profile />;
      default:
        return <Home onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className={`min-h-screen w-full flex justify-center bg-gray-50 dark:bg-zinc-950 transition-colors duration-300 overflow-hidden`}>
      {/* Mobile App Container */}
      <div className="relative w-full max-w-md h-[100dvh] bg-white/40 dark:bg-black/40 backdrop-blur-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Animated Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-purple-400/30 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-cyan-400/30 dark:bg-cyan-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-20%] left-[20%] w-72 h-72 bg-blue-400/30 dark:bg-blue-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

        {/* Header */}
        <header className="relative z-10 flex items-center justify-between px-6 py-4 pt-8 backdrop-blur-md bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-300">
              NeMo
            </h1>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-white/20 dark:bg-white/5 backdrop-blur-md border border-white/30 dark:border-white/10 text-gray-700 dark:text-gray-300 hover:bg-white/30 dark:hover:bg-white/10 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden pb-24 scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 z-50 px-6 py-4 pb-8 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border-t border-white/20 dark:border-white/5 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
          <div className="flex justify-between items-center">
            <NavItem icon={<HomeIcon size={24} />} label="Home" isActive={activeTab === 'home'} onClick={() => setActiveTab('home')} />
            <NavItem icon={<Scissors size={24} />} label="Editor" isActive={activeTab === 'editor'} onClick={() => setActiveTab('editor')} />
            
            {/* Center FAB */}
            <div className="relative -top-6">
              <button 
                onClick={() => setActiveTab('editor')}
                className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30 text-white transform transition-transform hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-20" />
                <Scissors size={24} />
              </button>
            </div>

            <NavItem icon={<Wand2 size={24} />} label="AI Tools" isActive={activeTab === 'ai'} onClick={() => setActiveTab('ai')} />
            <NavItem icon={<User size={24} />} label="Profile" isActive={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          </div>
        </nav>
      </div>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
        isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
      }`}
    >
      <div className="relative">
        {icon}
        {isActive && (
          <motion.div
            layoutId="nav-indicator"
            className="absolute -bottom-2 left-1/2 w-1 h-1 bg-indigo-600 dark:bg-indigo-400 rounded-full"
            style={{ x: '-50%' }}
          />
        )}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
