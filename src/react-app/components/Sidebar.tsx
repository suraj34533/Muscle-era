import { motion } from 'framer-motion';
import { 
  Home, 
  Users, 
  Calendar, 
  Activity, 
  BarChart3,
  Settings,
  CreditCard,
  Target,
  Calculator,
  User,
  Dumbbell
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useLocation, useNavigate } from 'react-router';

const menuItems = {
  member: [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Activity, label: 'Workouts', path: '/workouts' },
    { icon: Target, label: 'My Progress', path: '/progress' },
    { icon: Calendar, label: 'Book Classes', path: '/booking' },
    { icon: CreditCard, label: 'Membership', path: '/membership' },
    { icon: Calculator, label: 'Calculators', path: '/calculators' },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: Dumbbell, label: 'Powerlifting', path: '/powerlifting' },
  ],
  manager: [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Members', path: '/members' },
    { icon: Activity, label: 'Attendance', path: '/attendance' },
    { icon: Calendar, label: 'Class Management', path: '/class-management' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: CreditCard, label: 'Payments', path: '/payments' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: User, label: 'Profile', path: '/profile' },
  ],
};

export default function Sidebar() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const userRole = user.role || 'member';
  const userMenuItems = menuItems[userRole] || menuItems.member;

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 backdrop-blur-lg border-r transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-slate-900/80 border-cyan-500/20'
          : 'bg-white/80 border-orange-200/50'
      }`}
    >
      <div className="p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-lg ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20'
              : 'bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-200'
          }`}
        >
          <h3 className={`font-semibold text-lg ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            {userRole.charAt(0).toUpperCase() + userRole.slice(1)} Portal
          </h3>
        </motion.div>

        <nav className="space-y-2">
          {userMenuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                  isActive
                    ? theme === 'dark'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                      : 'bg-gradient-to-r from-orange-400 to-yellow-500 text-white shadow-lg shadow-orange-400/25'
                    : theme === 'dark'
                      ? 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>
    </motion.aside>
  );
}
