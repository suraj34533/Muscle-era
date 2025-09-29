import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { 
  TrendingUp, 
  Weight, 
  Target, 
  Edit3,
  Save,
  X,
  BarChart3,
  Activity
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';

interface ProgressStats {
  weight: number;
  bodyFat: number;
  squatPR: number;
  benchPR: number;
  deadliftPR: number;
}

interface ProgressEntry {
  date: string;
  weight: number;
  bodyFat: number;
  squatPR: number;
  benchPR: number;
  deadliftPR: number;
}

export default function Progress() {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState<ProgressStats>({
    weight: 75,
    bodyFat: 15,
    squatPR: 100,
    benchPR: 80,
    deadliftPR: 120
  });

  // Mock data for charts - in a real app this would come from the API
  const progressData: ProgressEntry[] = [
    { date: '2024-01', weight: 73, bodyFat: 18, squatPR: 85, benchPR: 70, deadliftPR: 105 },
    { date: '2024-02', weight: 74, bodyFat: 17, squatPR: 90, benchPR: 72, deadliftPR: 110 },
    { date: '2024-03', weight: 74.5, bodyFat: 16.5, squatPR: 92, benchPR: 75, deadliftPR: 112 },
    { date: '2024-04', weight: 75, bodyFat: 16, squatPR: 95, benchPR: 77, deadliftPR: 115 },
    { date: '2024-05', weight: 75.5, bodyFat: 15.5, squatPR: 98, benchPR: 78, deadliftPR: 118 },
    { date: '2024-06', weight: 75, bodyFat: 15, squatPR: 100, benchPR: 80, deadliftPR: 120 },
  ];

  const handleSave = () => {
    // In a real app, this would save to the API
    console.log('Saving progress:', editValues);
    setIsEditing(false);
  };

  const StatCard = ({ 
    title, 
    value, 
    unit, 
    change, 
    icon: Icon, 
    color, 
    isEditable = false,
    field 
  }: {
    title: string;
    value: number;
    unit: string;
    change: string;
    icon: React.ElementType;
    color: string;
    isEditable?: boolean;
    field?: keyof ProgressStats;
  }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`p-6 rounded-2xl backdrop-blur-lg transition-all duration-300 hover:scale-105 ${
        theme === 'dark'
          ? 'bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40'
          : 'bg-white/70 border border-orange-200/50 hover:border-orange-300/60'
      }`}
      style={{
        transform: 'perspective(1000px)',
        boxShadow: theme === 'dark'
          ? '0 10px 30px rgba(6, 182, 212, 0.2)'
          : '0 10px 30px rgba(251, 146, 60, 0.2)',
      }}
      whileHover={{ rotateX: 5, rotateY: 5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {isEditable && isEditing && field && (
          <input
            type="number"
            value={editValues[field]}
            onChange={(e) => setEditValues(prev => ({
              ...prev,
              [field]: parseFloat(e.target.value) || 0
            }))}
            className={`w-20 p-1 text-sm rounded border ${
              theme === 'dark'
                ? 'bg-slate-700 border-slate-600 text-white'
                : 'bg-white border-gray-300 text-gray-900'
            }`}
          />
        )}
      </div>
      <h3 className={`font-semibold text-3xl mb-1 ${
        theme === 'dark' ? 'text-white' : 'text-gray-900'
      }`}>
        {isEditable && isEditing && field ? editValues[field] : value}{unit}
      </h3>
      <p className={`text-sm font-medium mb-1 ${
        theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
      }`}>
        {title}
      </p>
      <p className={`text-xs flex items-center gap-1 ${
        change.startsWith('+') ? 'text-green-500' : 'text-red-500'
      }`}>
        <TrendingUp className="w-3 h-3" />
        {change} this month
      </p>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div>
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
            MY PROGRESS
          </h1>
          <p className={`text-xl font-elegant ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Track Your Fitness Journey
          </p>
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
                onClick={() => setIsEditing(false)}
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
              Edit Stats
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Current Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <StatCard
          title="Current Weight"
          value={75}
          unit="kg"
          change="+2kg"
          icon={Weight}
          color={theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-red-500'}
          isEditable
          field="weight"
        />
        <StatCard
          title="Body Fat %"
          value={15}
          unit="%"
          change="-3%"
          icon={Activity}
          color={theme === 'dark' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-green-500 to-teal-500'}
          isEditable
          field="bodyFat"
        />
        <StatCard
          title="Squat PR"
          value={100}
          unit="kg"
          change="+15kg"
          icon={Target}
          color={theme === 'dark' ? 'bg-gradient-to-r from-purple-500 to-pink-600' : 'bg-gradient-to-r from-purple-500 to-indigo-500'}
          isEditable
          field="squatPR"
        />
        <StatCard
          title="Bench PR"
          value={80}
          unit="kg"
          change="+10kg"
          icon={BarChart3}
          color={theme === 'dark' ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-yellow-500 to-red-500'}
          isEditable
          field="benchPR"
        />
        <StatCard
          title="Deadlift PR"
          value={120}
          unit="kg"
          change="+15kg"
          icon={TrendingUp}
          color={theme === 'dark' ? 'bg-gradient-to-r from-red-500 to-pink-600' : 'bg-gradient-to-r from-red-500 to-orange-500'}
          isEditable
          field="deadliftPR"
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Weight & Body Fat Chart */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-bold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Weight & Body Fat Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'} />
              <XAxis dataKey="date" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF',
                  border: theme === 'dark' ? '1px solid #374151' : '1px solid #E5E7EB',
                  borderRadius: '8px',
                  color: theme === 'dark' ? '#FFFFFF' : '#000000'
                }}
              />
              <Area
                type="monotone"
                dataKey="weight"
                stroke={theme === 'dark' ? '#06B6D4' : '#F97316'}
                fill={theme === 'dark' ? '#06B6D4' : '#F97316'}
                fillOpacity={0.3}
                name="Weight (kg)"
              />
              <Area
                type="monotone"
                dataKey="bodyFat"
                stroke={theme === 'dark' ? '#10B981' : '#059669'}
                fill={theme === 'dark' ? '#10B981' : '#059669'}
                fillOpacity={0.3}
                name="Body Fat (%)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Strength PRs Chart */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-bold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Strength Progress (PRs)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'} />
              <XAxis dataKey="date" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF',
                  border: theme === 'dark' ? '1px solid #374151' : '1px solid #E5E7EB',
                  borderRadius: '8px',
                  color: theme === 'dark' ? '#FFFFFF' : '#000000'
                }}
              />
              <Line
                type="monotone"
                dataKey="squatPR"
                stroke="#8B5CF6"
                strokeWidth={3}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                name="Squat PR (kg)"
              />
              <Line
                type="monotone"
                dataKey="benchPR"
                stroke="#F59E0B"
                strokeWidth={3}
                dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                name="Bench PR (kg)"
              />
              <Line
                type="monotone"
                dataKey="deadliftPR"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
                name="Deadlift PR (kg)"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Monthly Summary */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className={`p-6 rounded-2xl backdrop-blur-lg ${
          theme === 'dark'
            ? 'bg-slate-800/50 border border-cyan-500/20'
            : 'bg-white/70 border border-orange-200/50'
        }`}
      >
        <h3 className={`text-xl font-bold mb-6 ${
          theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
        }`}>
          Monthly Summary
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={progressData.slice(-6)}>
            <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'} />
            <XAxis dataKey="date" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
            <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
            <Tooltip 
              contentStyle={{
                backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF',
                border: theme === 'dark' ? '1px solid #374151' : '1px solid #E5E7EB',
                borderRadius: '8px',
                color: theme === 'dark' ? '#FFFFFF' : '#000000'
              }}
            />
            <Bar dataKey="squatPR" fill="#8B5CF6" name="Squat PR" radius={[4, 4, 0, 0]} />
            <Bar dataKey="benchPR" fill="#F59E0B" name="Bench PR" radius={[4, 4, 0, 0]} />
            <Bar dataKey="deadliftPR" fill="#EF4444" name="Deadlift PR" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}
