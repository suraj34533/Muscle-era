import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { Dumbbell, Play, Clock, Target, Plus, Check } from 'lucide-react';

interface Exercise {
  name: string;
  sets?: string;
  reps?: string;
  notes?: string;
}

interface WorkoutCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  exercises: Exercise[];
}

const workoutCategories: WorkoutCategory[] = [
  {
    id: 'chest',
    name: 'Chest',
    icon: '💪',
    color: 'from-red-500 to-pink-600',
    exercises: [
      { name: 'Flat Barbell Bench Press', sets: '4', reps: '8-10' },
      { name: 'Incline Dumbbell Press', sets: '3', reps: '10-12' },
      { name: 'Chest Dips', sets: '3', reps: '8-12', notes: 'weighted if possible' },
      { name: 'Cable Fly / Pec Deck', sets: '3', reps: '12-15' },
      { name: 'Push-Ups', sets: '2', reps: 'to failure', notes: 'finisher/burnout' },
    ]
  },
  {
    id: 'back',
    name: 'Back',
    icon: '🏋️',
    color: 'from-blue-500 to-cyan-600',
    exercises: [
      { name: 'Pull-Ups', sets: '4', reps: '6-10', notes: 'weighted if strong enough' },
      { name: 'Barbell Bent-Over Row', sets: '4', reps: '8-10' },
      { name: 'Lat Pulldown', sets: '3', reps: '10-12' },
      { name: 'Seated Cable Row', sets: '3', reps: '10-12' },
      { name: 'Dumbbell Single-Arm Row', sets: '3', reps: '10-12' },
      { name: 'Face Pulls', sets: '3', reps: '15-20', notes: 'rear delts + traps' },
    ]
  },
  {
    id: 'shoulders',
    name: 'Shoulders',
    icon: '🔥',
    color: 'from-orange-500 to-red-600',
    exercises: [
      { name: 'Overhead Barbell Press / Dumbbell Press', sets: '4', reps: '8-10' },
      { name: 'Arnold Press', sets: '3', reps: '10-12' },
      { name: 'Dumbbell Lateral Raise', sets: '4', reps: '12-15' },
      { name: 'Cable Lateral Raise', sets: '3', reps: '12-15', notes: 'constant tension' },
      { name: 'Rear Delt Fly', sets: '3', reps: '12-15', notes: 'dumbbell or machine' },
      { name: 'Shrugs', sets: '3', reps: '12-15', notes: 'traps' },
    ]
  },
  {
    id: 'biceps',
    name: 'Biceps',
    icon: '💪',
    color: 'from-purple-500 to-indigo-600',
    exercises: [
      { name: 'Barbell Curl', sets: '4', reps: '8-10' },
      { name: 'Dumbbell Incline Curl', sets: '3', reps: '10-12' },
      { name: 'Preacher Curl', sets: '3', reps: '10-12', notes: 'machine/bench' },
      { name: 'Hammer Curl', sets: '3', reps: '10-12' },
      { name: 'Concentration Curl', sets: '2', reps: '12-15' },
    ]
  },
  {
    id: 'triceps',
    name: 'Triceps',
    icon: '⚡',
    color: 'from-yellow-500 to-orange-600',
    exercises: [
      { name: 'Close-Grip Bench Press', sets: '4', reps: '8-10' },
      { name: 'Overhead Dumbbell Extension', sets: '3', reps: '10-12' },
      { name: 'Skull Crushers', sets: '3', reps: '10-12', notes: 'EZ bar' },
      { name: 'Cable Rope Pushdowns', sets: '3', reps: '12-15' },
      { name: 'Dips', sets: '3', reps: '8-12', notes: 'triceps focus' },
    ]
  },
  {
    id: 'legs',
    name: 'Legs',
    icon: '🦵',
    color: 'from-green-500 to-teal-600',
    exercises: [
      { name: 'Barbell Squats', sets: '4', reps: '8-10' },
      { name: 'Romanian Deadlift', sets: '4', reps: '8-10' },
      { name: 'Leg Press', sets: '3', reps: '12-15' },
      { name: 'Bulgarian Split Squat', sets: '3', reps: '10-12' },
      { name: 'Leg Curl', sets: '3', reps: '12-15', notes: 'machine' },
      { name: 'Leg Extension', sets: '3', reps: '12-15', notes: 'machine' },
      { name: 'Standing Calf Raises', sets: '4', reps: '15-20' },
      { name: 'Seated Calf Raises', sets: '3', reps: '15-20' },
    ]
  },
  {
    id: 'abs',
    name: 'Abs/Core',
    icon: '🎯',
    color: 'from-pink-500 to-rose-600',
    exercises: [
      { name: 'Hanging Leg Raises', sets: '3', reps: '10-15' },
      { name: 'Cable Crunch', sets: '3', reps: '15-20' },
      { name: 'Plank Variations', sets: '3', reps: '30-60s' },
      { name: 'Ab Wheel Rollouts', sets: '3', reps: '8-12' },
    ]
  },
];

export default function Workouts() {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  const toggleExerciseComplete = (categoryId: string, exerciseName: string) => {
    const exerciseKey = `${categoryId}-${exerciseName}`;
    const newCompleted = new Set(completedExercises);
    if (newCompleted.has(exerciseKey)) {
      newCompleted.delete(exerciseKey);
    } else {
      newCompleted.add(exerciseKey);
    }
    setCompletedExercises(newCompleted);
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
          WORKOUTS
        </h1>
        <p className={`text-xl font-elegant ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Train Every Muscle Group with Precision
        </p>
      </motion.div>

      {/* Workout Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {workoutCategories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`relative group cursor-pointer`}
            onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
            style={{
              transform: 'perspective(1000px)',
              transformStyle: 'preserve-3d',
            }}
            whileHover={{ 
              scale: 1.05, 
              rotateY: 5,
              rotateX: 5,
              z: 50
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* 3D Card Container */}
            <div 
              className={`relative h-48 rounded-3xl backdrop-blur-lg border-2 overflow-hidden transition-all duration-500 ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-slate-800/60 via-slate-900/40 to-slate-800/60 border-cyan-500/30 hover:border-cyan-400/60'
                  : 'bg-gradient-to-br from-white/70 via-orange-50/30 to-white/70 border-orange-200/50 hover:border-orange-300/80'
              }`}
              style={{
                boxShadow: theme === 'dark'
                  ? '0 25px 80px rgba(6, 182, 212, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  : '0 25px 80px rgba(251, 146, 60, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
                transform: 'translateZ(20px)',
              }}
            >
              {/* Animated Background Gradient */}
              <div 
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              />
              
              {/* Floating Animation Elements */}
              <div className="absolute top-4 right-4 text-4xl animate-bounce">
                {category.icon}
              </div>
              
              {/* Card Content */}
              <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                <div>
                  <h3 className={`text-2xl font-bold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  }`}
                  style={{
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
                    transform: 'translateZ(10px)',
                  }}>
                    {category.name}
                  </h3>
                  <p className={`text-sm ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {category.exercises.length} exercises
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <motion.div
                    className={`p-3 rounded-full ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                        : 'bg-gradient-to-r from-orange-500 to-red-500'
                    } shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Dumbbell className="w-6 h-6 text-white" />
                  </motion.div>
                  
                  <div className="text-right">
                    <p className={`text-xs ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      Est. 45-60 min
                    </p>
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
            </div>
          </motion.div>
        ))}
      </div>

      {/* Exercise Details Modal */}
      {selectedCategory && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`mt-8 p-8 rounded-3xl backdrop-blur-lg border-2 ${
            theme === 'dark'
              ? 'bg-slate-800/60 border-cyan-500/30'
              : 'bg-white/70 border-orange-200/50'
          } shadow-2xl`}
        >
          {(() => {
            const category = workoutCategories.find(c => c.id === selectedCategory)!;
            return (
              <>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{category.icon}</span>
                    <div>
                      <h2 className={`text-3xl font-bold ${
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      }`}>
                        {category.name} Workout
                      </h2>
                      <p className={`text-lg ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {category.exercises.length} exercises • 45-60 minutes
                      </p>
                    </div>
                  </div>
                  
                  <motion.button
                    className={`px-6 py-3 rounded-xl font-semibold text-white shadow-lg ${
                      theme === 'dark'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                        : 'bg-gradient-to-r from-orange-500 to-red-500'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-5 h-5 inline mr-2" />
                    Start Workout
                  </motion.button>
                </div>

                <div className="grid gap-4">
                  {category.exercises.map((exercise, index) => {
                    const exerciseKey = `${category.id}-${exercise.name}`;
                    const isCompleted = completedExercises.has(exerciseKey);
                    
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-4 rounded-xl transition-all duration-300 ${
                          isCompleted
                            ? theme === 'dark'
                              ? 'bg-green-500/20 border border-green-500/50'
                              : 'bg-green-100/80 border border-green-300'
                            : theme === 'dark'
                              ? 'bg-slate-700/40 hover:bg-slate-600/60'
                              : 'bg-white/60 hover:bg-white/90'
                        } border ${
                          theme === 'dark' ? 'border-slate-600/50' : 'border-gray-200/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className={`font-semibold text-lg ${
                              isCompleted && theme === 'dark' ? 'text-green-300' :
                              isCompleted && theme === 'light' ? 'text-green-700' :
                              theme === 'dark' ? 'text-white' : 'text-gray-900'
                            } ${isCompleted ? 'line-through' : ''}`}>
                              {exercise.name}
                            </h4>
                            <div className="flex items-center gap-4 mt-2">
                              {exercise.sets && (
                                <span className={`text-sm flex items-center gap-1 ${
                                  theme === 'dark' ? 'text-cyan-400' : 'text-orange-600'
                                }`}>
                                  <Target className="w-4 h-4" />
                                  {exercise.sets} sets
                                </span>
                              )}
                              {exercise.reps && (
                                <span className={`text-sm flex items-center gap-1 ${
                                  theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
                                }`}>
                                  <Clock className="w-4 h-4" />
                                  {exercise.reps} reps
                                </span>
                              )}
                            </div>
                            {exercise.notes && (
                              <p className={`text-sm mt-1 ${
                                theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                              }`}>
                                💡 {exercise.notes}
                              </p>
                            )}
                          </div>
                          
                          <motion.button
                            onClick={() => toggleExerciseComplete(category.id, exercise.name)}
                            className={`p-2 rounded-lg transition-all duration-200 ${
                              isCompleted
                                ? 'bg-green-500/20 text-green-400'
                                : theme === 'dark'
                                  ? 'bg-slate-600/50 text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-400'
                                  : 'bg-gray-100 text-gray-600 hover:bg-orange-100 hover:text-orange-600'
                            }`}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            {isCompleted ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                          </motion.button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </motion.div>
      )}
    </div>
  );
}
