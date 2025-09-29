import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAPI, apiPost } from '../hooks/useAPI';
import { 
  LogIn, 
  LogOut, 
  Calendar,
  CheckCircle2,
  Activity,
  Timer
} from 'lucide-react';

interface AttendanceRecord {
  id: number;
  check_in_time: string;
  check_out_time: string | null;
  date: string;
  session_duration: number | null;
  is_checked_out: boolean;
}

interface AttendanceStatus {
  isCheckedIn: boolean;
  checkInTime: string | null;
  sessionDuration: number | null;
}

export default function Attendance() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { data: attendanceHistory, refetch: refetchHistory } = useAPI<AttendanceRecord[]>(
    `/api/attendance/history/${user?.id}`
  );

  const fetchAttendanceStatus = async () => {
    if (!user?.id) return;
    try {
      const response = await fetch(`/api/attendance/status/${user.id}`);
      const status = await response.json();
      setAttendanceStatus(status);
    } catch (error) {
      console.error('Error fetching attendance status:', error);
    }
  };

  useEffect(() => {
    fetchAttendanceStatus();
  }, [user?.id]);

  const handleCheckIn = async () => {
    if (!user?.id) return;
    setIsLoading(true);
    try {
      await apiPost('/api/attendance/checkin', { userId: user.id });
      await fetchAttendanceStatus();
      refetchHistory();
    } catch (error) {
      console.error('Check-in failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckOut = async () => {
    if (!user?.id) return;
    setIsLoading(true);
    try {
      await apiPost('/api/attendance/checkout', { userId: user.id });
      await fetchAttendanceStatus();
      refetchHistory();
    } catch (error) {
      console.error('Check-out failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getSessionDuration = () => {
    if (!attendanceStatus?.checkInTime) return 0;
    const checkIn = new Date(attendanceStatus.checkInTime);
    const now = new Date();
    return Math.floor((now.getTime() - checkIn.getTime()) / 1000 / 60);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={`text-4xl md:text-5xl font-luxury font-bold mb-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 via-red-500 to-yellow-600 bg-clip-text text-transparent'
        }`} 
        style={{
          textShadow: theme === 'dark' 
            ? '0 0 30px rgba(6, 182, 212, 0.5)'
            : '0 0 30px rgba(251, 146, 60, 0.5)',
          transform: 'perspective(500px) rotateX(15deg)',
        }}>
          Attendance Tracker
        </h1>
        <p className={`text-lg font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Track your gym sessions and build consistency
        </p>
      </motion.div>

      {/* Check-in/Check-out Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`p-8 rounded-3xl backdrop-blur-lg border-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-br from-slate-800/60 via-slate-900/40 to-slate-800/60 border-cyan-500/30'
            : 'bg-gradient-to-br from-white/70 via-orange-50/30 to-white/70 border-orange-200/50'
        } shadow-2xl`}
        style={{
          boxShadow: theme === 'dark'
            ? '0 20px 60px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            : '0 20px 60px rgba(251, 146, 60, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
        }}
      >
        <div className="text-center">
          {attendanceStatus?.isCheckedIn ? (
            <div className="space-y-6">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                    : 'bg-gradient-to-r from-green-500 to-teal-500'
                } shadow-lg`}
              >
                <CheckCircle2 className="w-12 h-12 text-white" />
              </motion.div>
              <div>
                <h3 className={`text-2xl font-bold mb-2 ${
                  theme === 'dark' ? 'text-green-400' : 'text-green-600'
                }`}>
                  You're Checked In!
                </h3>
                <p className={`text-lg mb-4 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Started at {attendanceStatus.checkInTime && formatTime(attendanceStatus.checkInTime)}
                </p>
                <div className={`text-3xl font-bold mb-6 ${
                  theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                }`}>
                  {formatDuration(getSessionDuration())}
                </div>
                <motion.button
                  onClick={handleCheckOut}
                  disabled={isLoading}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg text-white shadow-2xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700'
                      : 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600'
                  } disabled:opacity-50`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: '0 10px 30px rgba(239, 68, 68, 0.4)',
                  }}
                >
                  <LogOut className="inline w-6 h-6 mr-2" />
                  {isLoading ? 'Checking Out...' : 'Check Out'}
                </motion.button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center ${
                  theme === 'dark'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                    : 'bg-gradient-to-r from-orange-500 to-red-500'
                } shadow-lg`}
              >
                <LogIn className="w-12 h-12 text-white" />
              </motion.div>
              <div>
                <h3 className={`text-2xl font-bold mb-4 ${
                  theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                }`}>
                  Ready to Crush Today's Workout?
                </h3>
                <motion.button
                  onClick={handleCheckIn}
                  disabled={isLoading}
                  className={`px-8 py-4 rounded-2xl font-bold text-lg text-white shadow-2xl transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                      : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                  } disabled:opacity-50`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: theme === 'dark'
                      ? '0 10px 30px rgba(6, 182, 212, 0.4)'
                      : '0 10px 30px rgba(251, 146, 60, 0.4)',
                  }}
                >
                  <LogIn className="inline w-6 h-6 mr-2" />
                  {isLoading ? 'Checking In...' : 'Check In'}
                </motion.button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Attendance History */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className={`rounded-3xl backdrop-blur-lg border ${
          theme === 'dark'
            ? 'bg-slate-800/40 border-cyan-500/20'
            : 'bg-white/60 border-orange-200/50'
        } shadow-xl overflow-hidden`}
      >
        <div className={`p-6 border-b ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20'
            : 'bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border-orange-200'
        }`}>
          <h3 className={`text-2xl font-elegant font-bold ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
          }`}
          style={{
            textShadow: theme === 'dark' 
              ? '0 0 20px rgba(6, 182, 212, 0.3)'
              : '0 0 20px rgba(251, 146, 60, 0.3)',
          }}>
            <Calendar className="inline w-7 h-7 mr-3" />
            Recent Sessions
          </h3>
        </div>
        
        <div className="p-6">
          {attendanceHistory && attendanceHistory.length > 0 ? (
            <div className="space-y-4">
              {attendanceHistory.slice(0, 10).map((record, index) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                  className={`p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                    theme === 'dark'
                      ? 'bg-slate-700/50 hover:bg-slate-600/50'
                      : 'bg-white/70 hover:bg-white/90'
                  } backdrop-blur-sm border ${
                    theme === 'dark' ? 'border-slate-600/50' : 'border-gray-200/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        record.is_checked_out
                          ? theme === 'dark' ? 'bg-green-500/20 text-green-400' : 'bg-green-500/20 text-green-600'
                          : theme === 'dark' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-yellow-500/20 text-yellow-600'
                      }`}>
                        {record.is_checked_out ? <CheckCircle2 className="w-6 h-6" /> : <Timer className="w-6 h-6" />}
                      </div>
                      <div>
                        <p className={`font-semibold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}>
                          {new Date(record.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </p>
                        <p className={`text-sm ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {formatTime(record.check_in_time)}
                          {record.check_out_time && ` - ${formatTime(record.check_out_time)}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {record.session_duration ? (
                        <p className={`font-bold ${
                          theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
                        }`}>
                          {formatDuration(record.session_duration)}
                        </p>
                      ) : (
                        <p className={`text-sm ${
                          theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                        }`}>
                          In Progress
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className={`text-center py-8 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">No attendance records yet</p>
              <p className="text-sm">Check in to start tracking your sessions!</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
