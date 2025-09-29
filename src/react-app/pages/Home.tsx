import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { Dumbbell, Zap, Users, BarChart3, ArrowRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme } = useTheme();

  React.useEffect(() => {
    if (user) {
      const dashboardRoutes = {
        member: '/dashboard',
        employee: '/employee-dashboard',
        manager: '/manager-dashboard',
        owner: '/owner-dashboard',
      };
      navigate(dashboardRoutes[user.role] || '/dashboard');
    }
  }, [user, navigate]);

  const features = [
    {
      icon: Dumbbell,
      title: 'AI-Powered Workouts',
      description: 'Personalized workout plans powered by advanced AI algorithms'
    },
    {
      icon: Zap,
      title: 'Voice Assistant',
      description: 'Mocha AI companion for motivation and guidance'
    },
    {
      icon: Users,
      title: 'Member Management',
      description: 'Complete membership and attendance tracking system'
    },
    {
      icon: BarChart3,
      title: 'Progress Analytics',
      description: 'Detailed insights into your fitness journey'
    }
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <motion.h1
            className={`text-6xl md:text-8xl font-luxury font-bold mb-6 ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-orange-500 via-red-500 to-yellow-600 bg-clip-text text-transparent'
            }`}
            animate={{ 
              textShadow: theme === 'dark' 
                ? ['0 0 20px rgba(6, 182, 212, 0.3)', '0 0 40px rgba(6, 182, 212, 0.5)', '0 0 20px rgba(6, 182, 212, 0.3)']
                : ['0 0 20px rgba(251, 146, 60, 0.3)', '0 0 40px rgba(251, 146, 60, 0.5)', '0 0 20px rgba(251, 146, 60, 0.3)']
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Muscle Era
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className={`text-xl md:text-2xl font-elegant mb-8 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            Next-Generation AI-Powered Gym Management System
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              onClick={() => navigate('/login')}
              className={`px-8 py-4 rounded-full font-semibold text-lg shadow-2xl transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/25 hover:shadow-cyan-500/40'
                  : 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-orange-500/25 hover:shadow-orange-500/40'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
              <ArrowRight className="inline w-5 h-5 ml-2" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              className={`p-6 rounded-2xl backdrop-blur-lg transition-all duration-300 hover:scale-105 ${
                theme === 'dark'
                  ? 'bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40'
                  : 'bg-white/50 border border-orange-200/50 hover:border-orange-300/60'
              }`}
              whileHover={{ scale: 1.05 }}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                  : 'bg-gradient-to-r from-orange-500 to-red-500'
              }`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className={`font-elegant font-semibold text-lg mb-2 ${
                theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
              }`}>
                {feature.title}
              </h3>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
