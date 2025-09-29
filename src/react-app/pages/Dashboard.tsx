import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAPI } from '../hooks/useAPI';
import { 
  Users, 
  Activity, 
  Dumbbell, 
  Calendar, 
  TrendingUp, 
  CheckCircle2,
  Clock,
  Target,
  DollarSign,
  BarChart3
} from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, subtitle, color }: {
  icon: React.ElementType;
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) => {
  const { theme } = useTheme();
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`p-6 rounded-2xl backdrop-blur-lg transition-all duration-300 hover:scale-105 ${
        theme === 'dark'
          ? 'bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40'
          : 'bg-white/70 border border-orange-200/50 hover:border-orange-300/60'
      }`}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <TrendingUp className={`w-5 h-5 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
      </div>
      <h3 className={`font-semibold text-2xl mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        {value}
      </h3>
      <p className={`text-sm font-medium mb-1 ${theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'}`}>
        {title}
      </p>
      <p className={`text-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
        {subtitle}
      </p>
    </motion.div>
  );
};

const MemberDashboard = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { data: attendanceStatus } = useAPI<{isCheckedIn: boolean, checkInTime: string | null}>(`/api/attendance/status/${user?.id}`);
  const { data: attendanceHistory } = useAPI<any[]>(`/api/attendance/history/${user?.id}`);
  
  // Calculate stats from real data
  const thisMonth = new Date().getMonth();
  const thisMonthAttendance = attendanceHistory?.filter(record => {
    const recordDate = new Date(record.date);
    return recordDate.getMonth() === thisMonth && record.is_checked_out;
  }) || [];
  
  const totalHours = thisMonthAttendance.reduce((total, record) => {
    return total + (record.session_duration || 0);
  }, 0);
  
  const stats = [
    {
      icon: Activity,
      title: "Workouts This Month",
      value: thisMonthAttendance.length.toString(),
      subtitle: `${thisMonthAttendance.length > 0 ? '+' + Math.floor(thisMonthAttendance.length * 0.2) : '0'} from last month`,
      color: theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-red-500'
    },
    {
      icon: Target,
      title: "Current Status",
      value: attendanceStatus?.isCheckedIn ? "ACTIVE" : "READY",
      subtitle: attendanceStatus?.isCheckedIn ? "Currently training" : "Ready to train",
      color: attendanceStatus?.isCheckedIn 
        ? (theme === 'dark' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-green-500 to-teal-500')
        : (theme === 'dark' ? 'bg-gradient-to-r from-blue-500 to-cyan-600' : 'bg-gradient-to-r from-blue-500 to-indigo-500')
    },
    {
      icon: Clock,
      title: "Total Hours",
      value: `${Math.floor(totalHours / 60)}h ${totalHours % 60}m`,
      subtitle: "This month",
      color: theme === 'dark' ? 'bg-gradient-to-r from-purple-500 to-pink-600' : 'bg-gradient-to-r from-purple-500 to-indigo-500'
    },
    {
      icon: Dumbbell,
      title: "Consistency",
      value: thisMonthAttendance.length > 0 ? `${Math.min(100, Math.floor(thisMonthAttendance.length * 3.33))}%` : "0%",
      subtitle: "Monthly goal progress",
      color: theme === 'dark' ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-yellow-500 to-red-500'
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-elegant font-semibold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Recent Activities
          </h3>
          <div className="space-y-4">
            {[
              { activity: 'Upper Body Strength', time: '2 hours ago', status: 'completed' },
              { activity: 'Cardio Session', time: '1 day ago', status: 'completed' },
              { activity: 'Yoga Class', time: '2 days ago', status: 'completed' },
              { activity: 'Leg Day', time: '3 days ago', status: 'completed' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-opacity-50 hover:bg-opacity-80 transition-all duration-200"
              >
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <div className="flex-1">
                  <p className="font-medium">{item.activity}</p>
                  <p className="text-sm opacity-70">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Upcoming Classes */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-elegant font-semibold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Upcoming Classes
          </h3>
          <div className="space-y-4">
            {[
              { class: 'HIIT Training', instructor: 'Sarah Johnson', time: 'Today 6:00 PM' },
              { class: 'Strength Training', instructor: 'Mike Chen', time: 'Tomorrow 7:00 AM' },
              { class: 'Yoga Flow', instructor: 'Emma Davis', time: 'Wednesday 5:30 PM' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-opacity-50 hover:bg-opacity-80 transition-all duration-200"
              >
                <Calendar className="w-5 h-5 text-blue-500" />
                <div className="flex-1">
                  <p className="font-medium">{item.class}</p>
                  <p className="text-sm opacity-70">{item.instructor} • {item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ManagerDashboard = () => {
  const { theme } = useTheme();
  const { data: memberCount } = useAPI<{count: number}>('/api/members/count');
  const { data: attendanceStats } = useAPI<{todayCheckins: number, currentlyInGym: number, monthlyUniqueMembers: number}>('/api/attendance/stats');
  
  const stats = [
    {
      icon: Users,
      title: "Active Members",
      value: (memberCount?.count || 0).toString(),
      subtitle: `+${Math.floor((memberCount?.count || 0) * 0.08)} this month`,
      color: theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-blue-600' : 'bg-gradient-to-r from-orange-500 to-red-500'
    },
    {
      icon: DollarSign,
      title: "Monthly Revenue",
      value: `$${((memberCount?.count || 0) * 85).toLocaleString()}`,
      subtitle: "+8.5% from last month",
      color: theme === 'dark' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-green-500 to-teal-500'
    },
    {
      icon: Activity,
      title: "Check-ins Today",
      value: (attendanceStats?.todayCheckins || 0).toString(),
      subtitle: `${attendanceStats?.currentlyInGym || 0} currently in gym`,
      color: theme === 'dark' ? 'bg-gradient-to-r from-purple-500 to-pink-600' : 'bg-gradient-to-r from-purple-500 to-indigo-500'
    },
    {
      icon: BarChart3,
      title: "Monthly Active",
      value: (attendanceStats?.monthlyUniqueMembers || 0).toString(),
      subtitle: "Unique members",
      color: theme === 'dark' ? 'bg-gradient-to-r from-yellow-500 to-orange-600' : 'bg-gradient-to-r from-yellow-500 to-red-500'
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Staff Overview */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-elegant font-semibold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Staff Overview
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Sarah Johnson', role: 'Personal Trainer', status: 'On Duty', availability: '8 AM - 4 PM' },
              { name: 'Mike Chen', role: 'Fitness Instructor', status: 'On Duty', availability: '10 AM - 6 PM' },
              { name: 'Emma Davis', role: 'Yoga Instructor', status: 'Break', availability: '12 PM - 8 PM' },
            ].map((staff, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-opacity-50 hover:bg-opacity-80 transition-all duration-200"
              >
                <div className={`w-3 h-3 rounded-full ${
                  staff.status === 'On Duty' ? 'bg-green-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1">
                  <p className="font-medium">{staff.name}</p>
                  <p className="text-sm opacity-70">{staff.role} • {staff.availability}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  staff.status === 'On Duty' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {staff.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
              ? 'bg-slate-800/50 border border-cyan-500/20'
              : 'bg-white/70 border border-orange-200/50'
          }`}
        >
          <h3 className={`text-xl font-elegant font-semibold mb-6 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}>
            Recent Alerts
          </h3>
          <div className="space-y-4">
            {[
              { type: 'info', message: 'Equipment maintenance scheduled for tomorrow', time: '2 hours ago' },
              { type: 'warning', message: '3 memberships expiring this week', time: '4 hours ago' },
              { type: 'success', message: 'Monthly target achieved', time: '1 day ago' },
            ].map((alert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                className="flex items-start gap-4 p-3 rounded-lg bg-opacity-50 hover:bg-opacity-80 transition-all duration-200"
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  alert.type === 'info' ? 'bg-blue-500' :
                  alert.type === 'warning' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}></div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{alert.message}</p>
                  <p className="text-xs opacity-70">{alert.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();

  const getDashboardTitle = () => {
    switch (user?.role) {
      case 'member': return 'Member Dashboard';
      case 'manager': return 'Manager Dashboard';
      default: return 'Dashboard';
    }
  };

  const getDashboardContent = () => {
    switch (user?.role) {
      case 'member': return <MemberDashboard />;
      case 'manager': return <ManagerDashboard />;
      default: return <MemberDashboard />;
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-3xl md:text-4xl font-luxury font-bold mb-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent'
        }`}>
          {getDashboardTitle()}
        </h1>
        <p className={`text-lg font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Welcome back, {user?.name}! {user?.isDemo && '(Demo Mode)'}
        </p>
      </motion.div>

      {getDashboardContent()}
    </div>
  );
}
