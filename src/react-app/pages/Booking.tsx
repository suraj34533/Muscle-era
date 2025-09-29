import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Calendar, 
  Clock, 
  Users, 
  Star,
  Check,
  Plus,
  Filter
} from 'lucide-react';

interface ClassSchedule {
  id: string;
  name: string;
  instructor: string;
  time: string;
  duration: number;
  capacity: number;
  enrolled: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  color: string;
  icon: string;
  day: string;
}

export default function Booking() {
  const { theme } = useTheme();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [bookedClasses, setBookedClasses] = useState<Set<string>>(new Set());
  const [filterLevel, setFilterLevel] = useState<string>('All');
  const [weekSchedule, setWeekSchedule] = useState<{ [key: string]: ClassSchedule[] }>({});

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const response = await fetch('/api/classes');
        const data = await response.json();
        setWeekSchedule(data);
      } catch (error) {
        console.error("Error fetching schedule:", error);
      }
    };

    fetchSchedule();
  }, []);

  const days = Object.keys(weekSchedule);

  const toggleBooking = (classId: string) => {
    const newBooked = new Set(bookedClasses);
    if (newBooked.has(classId)) {
      newBooked.delete(classId);
    } else {
      newBooked.add(classId);
    }
    setBookedClasses(newBooked);
  };

  const filteredClasses = weekSchedule[selectedDay]?.filter(cls => 
    filterLevel === 'All' || cls.level === filterLevel
  ) || [];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return theme === 'dark' ? 'text-green-400' : 'text-green-600';
      case 'Intermediate': return theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600';
      case 'Advanced': return theme === 'dark' ? 'text-red-400' : 'text-red-600';
      default: return theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    }
  };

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
          BOOK CLASSES
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Reserve Your Spot in Premium Fitness Classes
        </p>
      </motion.div>

      {/* Day Selection */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`p-6 rounded-3xl backdrop-blur-lg border ${
          theme === 'dark'
            ? 'bg-slate-800/50 border-cyan-500/20'
            : 'bg-white/70 border-orange-200/50'
        }`}
      >
        <div className="flex flex-wrap gap-4 mb-6">
          {days.map((day, index) => (
            <motion.button
              key={day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedDay === day
                  ? theme === 'dark'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                    : 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : theme === 'dark'
                    ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50'
                    : 'bg-white/50 text-gray-700 hover:bg-white/80'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {day}
            </motion.button>
          ))}
        </div>

        {/* Filter */}
        <div className="flex items-center gap-4">
          <Filter className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-slate-700 border border-slate-600 text-white'
                : 'bg-white border border-gray-300 text-gray-900'
            }`}
          >
            <option value="All">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </motion.div>

      {/* Classes for Selected Day */}
      <div className="grid gap-6">
        {filteredClasses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-12 rounded-2xl ${
              theme === 'dark'
                ? 'bg-slate-800/30 text-gray-400'
                : 'bg-white/30 text-gray-600'
            }`}
          >
            <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-xl">No classes scheduled for {selectedDay}</p>
          </motion.div>
        ) : (
          filteredClasses.map((classItem, index) => {
            const isBooked = bookedClasses.has(classItem.id);
            const isFullyBooked = classItem.enrolled >= classItem.capacity;
            
            return (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`relative overflow-hidden rounded-3xl backdrop-blur-lg border-2 transition-all duration-500 ${
                  isBooked
                    ? theme === 'dark'
                      ? 'bg-gradient-to-r from-green-900/40 to-emerald-900/40 border-green-500/50'
                      : 'bg-gradient-to-r from-green-100/80 to-emerald-100/80 border-green-300'
                    : theme === 'dark'
                      ? 'bg-slate-800/60 border-cyan-500/30 hover:border-cyan-400/60'
                      : 'bg-white/70 border-orange-200/50 hover:border-orange-300/80'
                } group cursor-pointer`}
                style={{
                  transform: 'perspective(1000px)',
                  boxShadow: theme === 'dark'
                    ? '0 25px 80px rgba(6, 182, 212, 0.3)'
                    : '0 25px 80px rgba(251, 146, 60, 0.3)',
                }}
                whileHover={{ 
                  scale: 1.02, 
                  rotateX: 2,
                  rotateY: 2,
                  z: 50
                }}
                onClick={() => !isFullyBooked && toggleBooking(classItem.id)}
              >
                {/* Background Gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${classItem.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
                />
                
                {/* Floating Icon */}
                <div className="absolute top-6 right-6 text-5xl animate-pulse">
                  {classItem.icon}
                </div>

                <div className="relative z-10 p-8">
                  <div className="grid lg:grid-cols-3 gap-6 items-center">
                    {/* Class Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center gap-3 mb-4">
                        <h3 className={`text-2xl font-bold ${
                          theme === 'dark' ? 'text-white' : 'text-gray-900'
                        }`}
                        style={{
                          textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
                        }}>
                          {classItem.name}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getLevelColor(classItem.level)}`}
                        style={{
                          backgroundColor: `${getLevelColor(classItem.level).includes('green') ? 'rgb(34 197 94 / 0.2)' : 
                                          getLevelColor(classItem.level).includes('yellow') ? 'rgb(234 179 8 / 0.2)' : 
                                          'rgb(239 68 68 / 0.2)'}`
                        }}>
                          {classItem.level}
                        </span>
                      </div>
                      
                      <p className={`text-lg mb-4 ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {classItem.description}
                      </p>
                      
                      <div className="flex items-center gap-6 text-sm">
                        <span className={`flex items-center gap-2 ${
                          theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
                        }`}>
                          <Star className="w-4 h-4" />
                          {classItem.instructor}
                        </span>
                        <span className={`flex items-center gap-2 ${
                          theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
                        }`}>
                          <Clock className="w-4 h-4" />
                          {classItem.time} ({classItem.duration} min)
                        </span>
                        <span className={`flex items-center gap-2 ${
                          isFullyBooked ? 'text-red-400' : theme === 'dark' ? 'text-green-400' : 'text-green-600'
                        }`}>
                          <Users className="w-4 h-4" />
                          {classItem.enrolled}/{classItem.capacity} spots
                        </span>
                      </div>
                    </div>

                    {/* Booking Button */}
                    <div className="flex justify-end">
                      <motion.button
                        className={`px-8 py-4 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 ${
                          isBooked
                            ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                            : isFullyBooked
                              ? 'bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed'
                              : theme === 'dark'
                                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                                : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                        }`}
                        whileHover={!isFullyBooked ? { scale: 1.05 } : {}}
                        whileTap={!isFullyBooked ? { scale: 0.95 } : {}}
                        disabled={isFullyBooked}
                      >
                        {isBooked ? (
                          <>
                            <Check className="w-5 h-5 inline mr-2" />
                            Booked
                          </>
                        ) : isFullyBooked ? (
                          'Fully Booked'
                        ) : (
                          <>
                            <Plus className="w-5 h-5 inline mr-2" />
                            Book Now
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* 3D Edge Effect */}
                <div 
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%)',
                    transform: 'translateZ(1px)',
                  }}
                />
              </motion.div>
            );
          })
        )}
      </div>

      {/* My Bookings Summary */}
      {bookedClasses.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className={`p-6 rounded-3xl backdrop-blur-lg border ${
            theme === 'dark'
              ? 'bg-green-900/20 border-green-500/30'
              : 'bg-green-100/60 border-green-200/50'
          }`}
        >
          <h3 className={`text-xl font-bold mb-4 ${
            theme === 'dark' ? 'text-green-300' : 'text-green-700'
          }`}>
            🎉 My Bookings ({bookedClasses.size})
          </h3>
          <div className="flex flex-wrap gap-3">
            {Array.from(bookedClasses).map(classId => {
              const classItem = Object.values(weekSchedule).flat().find(c => c.id === classId);
              return classItem ? (
                <span
                  key={classId}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                    theme === 'dark'
                      ? 'bg-green-500/20 text-green-300'
                      : 'bg-green-500/20 text-green-700'
                  }`}
                >
                  {classItem.name} • {classItem.time}
                </span>
              ) : null;
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
