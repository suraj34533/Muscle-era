import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import AnimatedBackground from './AnimatedBackground';
import ThemeToggle from './ThemeToggle';
import Sidebar from './Sidebar';
import AIAssistantBubble from './AIAssistantBubble';
import { LogOut, User } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { theme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      theme === 'dark' 
        ? 'bg-slate-900 text-white' 
        : 'bg-orange-50 text-gray-900'
    }`}>
      <AnimatedBackground />
      
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`relative z-50 backdrop-blur-lg border-b transition-all duration-300 ${
          theme === 'dark'
            ? 'bg-slate-900/80 border-cyan-500/20'
            : 'bg-white/80 border-orange-200/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.h1 
              className={`text-2xl font-bold bg-gradient-to-r bg-clip-text text-transparent ${
                theme === 'dark'
                  ? 'from-cyan-400 to-blue-400'
                  : 'from-orange-500 to-yellow-600'
              }`}
              whileHover={{ scale: 1.05 }}
            >
              Muscle Era
            </motion.h1>
            
            <div className="flex items-center gap-4">
              {user && (
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium">{user.name}</span>
                  {user.isDemo && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      theme === 'dark'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : 'bg-orange-500/20 text-orange-600'
                    }`}>
                      Demo Mode
                    </span>
                  )}
                </div>
              )}
              
              <ThemeToggle />
              
              {user && (
                <motion.button
                  onClick={logout}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:text-white hover:bg-slate-800'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LogOut className="w-5 h-5" />
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="flex relative z-10">
        {user && <Sidebar />}
        <main className={`flex-1 ${user ? 'ml-64' : ''} transition-all duration-300`}>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
      
      {/* AI Assistant Chat Bubble */}
      <AIAssistantBubble />
    </div>
  );
}
