import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Edit3, 
  Save, 
  X, 
  Calendar,
  Target,
  Activity,
  Award,
  Clock,
  TrendingUp,
  Camera
} from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  age: number;
  gender: 'Male' | 'Female';
  height: number;
  weight: number;
  fitnessGoals: string[];
  joinDate: string;
  membershipType: string;
  profilePicture?: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  unlocked: boolean;
  date?: string;
  color: string;
}

const achievements: Achievement[] = [
  {
    id: 'first-workout',
    title: 'First Workout',
    description: 'Completed your first workout session',
    icon: Activity,
    unlocked: true,
    date: '2024-01-15',
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: 'week-streak',
    title: 'Week Warrior',
    description: 'Worked out 7 days in a row',
    icon: Calendar,
    unlocked: true,
    date: '2024-02-01',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'personal-best',
    title: 'Personal Best',
    description: 'Set a new personal record',
    icon: TrendingUp,
    unlocked: true,
    date: '2024-02-15',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    id: 'marathon',
    title: 'Marathon Master',
    description: 'Complete 100 workout sessions',
    icon: Award,
    unlocked: false,
    color: 'from-yellow-500 to-orange-600'
  },
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Complete 20 morning workouts',
    icon: Clock,
    unlocked: false,
    color: 'from-orange-500 to-red-600'
  },
];

export default function Profile() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.name || 'Demo User',
    email: user?.email || 'demo@muscle-era.com',
    age: 28,
    gender: 'Male',
    height: 175,
    weight: 75,
    fitnessGoals: ['Build Muscle', 'Increase Strength', 'Improve Endurance'],
    joinDate: '2024-01-15',
    membershipType: 'Committed (3 Months)',
  });
  const [editProfile, setEditProfile] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...editProfile });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditProfile({ ...profile });
    setIsEditing(false);
  };

  const calculateMembershipDays = () => {
    const joinDate = new Date(profile.joinDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - joinDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-5xl md:text-7xl font-luxury font-bold mb-4 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 via-red-500 to-yellow-600 bg-clip-text text-transparent'
        }`} 
        style={{
          textShadow: theme === 'dark' 
            ? '0 0 40px rgba(6, 182, 212, 0.6)'
            : '0 0 40px rgba(251, 146, 60, 0.6)',
          transform: 'perspective(800px) rotateX(15deg)',
          filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3))',
        }}>
          PROFILE
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Manage Your Fitness Journey
        </p>
      </motion.div>

      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`p-8 rounded-3xl backdrop-blur-lg border-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-slate-800/60 via-slate-900/40 to-slate-800/60 border-cyan-500/30'
            : 'bg-gradient-to-r from-white/70 via-blue-50/30 to-white/70 border-orange-200/50'
        } shadow-2xl`}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-6">
            {/* Profile Picture */}
            <div className="relative">
              <div className={`w-24 h-24 rounded-full ${
                theme === 'dark'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                  : 'bg-gradient-to-r from-orange-500 to-red-500'
              } flex items-center justify-center shadow-lg`}>
                <User className="w-12 h-12 text-white" />
              </div>
              <motion.button
                className={`absolute -bottom-2 -right-2 p-2 rounded-full ${
                  theme === 'dark'
                    ? 'bg-slate-700 text-cyan-400 hover:bg-slate-600'
                    : 'bg-white text-orange-600 hover:bg-gray-50'
                } shadow-lg transition-colors duration-200`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Camera className="w-4 h-4" />
              </motion.button>
            </div>
            
            <div>
              <h2 className={`text-3xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                {profile.name}
              </h2>
              <p className={`text-lg ${
                theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
              }`}>
                {profile.membershipType}
              </p>
              <p className={`text-sm ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Member for {calculateMembershipDays()} days
              </p>
            </div>
          </div>
          
          <div className="flex gap-3">
            {isEditing ? (
              <>
                <motion.button
                  onClick={handleSave}
                  className={`px-4 py-2 rounded-lg font-semibold text-white shadow-lg ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                      : 'bg-gradient-to-r from-green-500 to-teal-500'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Save className="w-4 h-4 inline mr-2" />
                  Save
                </motion.button>
                <motion.button
                  onClick={handleCancel}
                  className={`px-4 py-2 rounded-lg font-semibold ${
                    theme === 'dark'
                      ? 'bg-slate-600 text-white hover:bg-slate-500'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X className="w-4 h-4 inline mr-2" />
                  Cancel
                </motion.button>
              </>
            ) : (
              <motion.button
                onClick={() => setIsEditing(true)}
                className={`px-4 py-2 rounded-lg font-semibold text-white shadow-lg ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                    : 'bg-gradient-to-r from-orange-500 to-red-500'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Edit3 className="w-4 h-4 inline mr-2" />
                Edit Profile
              </motion.button>
            )}
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${
              theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
            }`}>
              Personal Information
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editProfile.name}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, name: e.target.value }))}
                    className={`w-full p-2 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-700 border border-slate-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  />
                ) : (
                  <p className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {profile.name}
                  </p>
                )}
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Email
                </label>
                <p className={`p-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {profile.email}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Age
                  </label>
                  {isEditing ? (
                    <input
                      type="number"
                      value={editProfile.age}
                      onChange={(e) => setEditProfile(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))}
                      className={`w-full p-2 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                    />
                  ) : (
                    <p className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.age}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Gender
                  </label>
                  {isEditing ? (
                    <select
                      value={editProfile.gender}
                      onChange={(e) => setEditProfile(prev => ({ ...prev, gender: e.target.value as 'Male' | 'Female' }))}
                      className={`w-full p-2 rounded-lg ${
                        theme === 'dark'
                          ? 'bg-slate-700 border border-slate-600 text-white'
                          : 'bg-white border border-gray-300 text-gray-900'
                      }`}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  ) : (
                    <p className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {profile.gender}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${
              theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
            }`}>
              Physical Stats
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Height (cm)
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editProfile.height}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))}
                    className={`w-full p-2 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-700 border border-slate-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  />
                ) : (
                  <p className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {profile.height} cm
                  </p>
                )}
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Weight (kg)
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editProfile.weight}
                    onChange={(e) => setEditProfile(prev => ({ ...prev, weight: parseInt(e.target.value) || 0 }))}
                    className={`w-full p-2 rounded-lg ${
                      theme === 'dark'
                        ? 'bg-slate-700 border border-slate-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  />
                ) : (
                  <p className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {profile.weight} kg
                  </p>
                )}
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-1 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  BMI
                </label>
                <p className={`p-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'}`}>
                  {((profile.weight / ((profile.height / 100) ** 2))).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className={`text-lg font-bold ${
              theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
            }`}>
              Fitness Goals
            </h3>
            
            <div className="space-y-2">
              {profile.fitnessGoals.map((goal, index) => (
                <div key={index} className={`flex items-center gap-2 p-2 rounded-lg ${
                  theme === 'dark' ? 'bg-slate-700/50' : 'bg-white/60'
                }`}>
                  <Target className={`w-4 h-4 ${
                    theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
                  }`} />
                  <span className={`text-sm ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}>
                    {goal}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className={`p-8 rounded-3xl backdrop-blur-lg border ${
          theme === 'dark'
            ? 'bg-slate-800/50 border-cyan-500/20'
            : 'bg-white/70 border-orange-200/50'
        }`}
      >
        <h3 className={`text-2xl font-bold mb-6 ${
          theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
        }`}>
          🏆 Achievements ({unlockedAchievements.length}/{achievements.length})
        </h3>
        
        {/* Unlocked Achievements */}
        <div className="mb-8">
          <h4 className={`text-lg font-semibold mb-4 ${
            theme === 'dark' ? 'text-green-300' : 'text-green-600'
          }`}>
            Unlocked
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {unlockedAchievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl backdrop-blur-lg border ${
                    theme === 'dark'
                      ? 'bg-green-900/20 border-green-500/30'
                      : 'bg-green-100/60 border-green-200/50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${achievement.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h5 className={`font-semibold ${
                        theme === 'dark' ? 'text-green-300' : 'text-green-700'
                      }`}>
                        {achievement.title}
                      </h5>
                      <p className={`text-xs ${
                        theme === 'dark' ? 'text-green-400' : 'text-green-600'
                      }`}>
                        {achievement.date}
                      </p>
                    </div>
                  </div>
                  <p className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* Locked Achievements */}
        <div>
          <h4 className={`text-lg font-semibold mb-4 ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Locked
          </h4>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lockedAchievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-xl backdrop-blur-lg border opacity-60 ${
                    theme === 'dark'
                      ? 'bg-slate-700/30 border-slate-600/30'
                      : 'bg-gray-100/30 border-gray-200/30'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${achievement.color} opacity-50`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h5 className={`font-semibold ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {achievement.title}
                      </h5>
                      <p className={`text-xs ${
                        theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                      }`}>
                        Locked
                      </p>
                    </div>
                  </div>
                  <p className={`text-sm ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
                  }`}>
                    {achievement.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
