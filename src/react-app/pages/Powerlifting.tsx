
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { ChevronDown, Dumbbell } from 'lucide-react';

const program = {
  title: "Powerbuilding Program (Weeks 1–11)",
  split: [
    "6 days per week",
    "Focus: Strength (SBD) + Hypertrophy",
    "Squat: 2x / Bench: 3x / Deadlift: 1–2x weekly"
  ],
  weeks: [
    {
      title: "WEEK 1–4 (Volume Base)",
      days: [
        {
          title: "DAY 1 – SQUAT FOCUS",
          exercises: [
            { name: "Squat", details: "4x6 @65–75%" },
            { name: "Pause Squat", details: "3x4" },
            { name: "Walking Lunges", details: "3x10" },
            { name: "Leg Press", details: "3x12" },
            { name: "Leg Curls", details: "3x12" },
            { name: "Weighted Abs", details: "3x15" }
          ]
        },
        {
          title: "DAY 2 – BENCH FOCUS",
          exercises: [
            { name: "Bench Press", details: "4x6 @65–75%" },
            { name: "Close Grip Bench", details: "3x6" },
            { name: "Incline DB Press", details: "3x10" },
            { name: "Weighted Dips", details: "3x8" },
            { name: "DB Flys", details: "3x12" },
            { name: "Tricep Pushdowns", details: "3x15" }
          ]
        },
        {
          title: "DAY 3 – DEADLIFT FOCUS",
          exercises: [
            { name: "Deadlift", details: "4x4 @65–75%" },
            { name: "Deficit Deadlift", details: "3x4" },
            { name: "Barbell Row", details: "3x8" },
            { name: "Weighted Pullups", details: "3x8" },
            { name: "Lat Pulldown", details: "3x12" },
            { name: "Barbell Curl", details: "3x10" }
          ]
        },
        {
            title: "DAY 4 – BENCH / SHOULDERS",
            exercises: [
              { name: "Bench Press", details: "4x6 @70%" },
              { name: "Overhead Press", details: "3x6" },
              { name: "DB Shoulder Press", details: "3x10" },
              { name: "Lateral Raise", details: "3x15" },
              { name: "Face Pulls", details: "3x15" },
              { name: "Skull Crushers", details: "3x12" }
            ]
        },
        {
            title: "DAY 5 – LEGS / PUMP",
            exercises: [
              { name: "Front Squat", details: "4x6" },
              { name: "Bulgarian Split Squat", details: "3x10" },
              { name: "Hack Squat", details: "3x12" },
              { name: "Leg Extension", details: "3x15" },
              { name: "Hamstring Curls", details: "3x12" },
              { name: "Calf Raises", details: "4x15" }
            ]
        },
        {
            title: "DAY 6 – BACK / ARMS",
            exercises: [
              { name: "Weighted Pullups", details: "4x8" },
              { name: "T-Bar Row", details: "3x10" },
              { name: "Seated Row", details: "3x12" },
              { name: "Lat Pulldown", details: "3x12" },
              { name: "Barbell Curl", details: "3x10" },
              { name: "Hammer Curl", details: "3x12" },
              { name: "Rope Pushdowns", details: "3x15" }
            ]
        }
      ]
    },
    {
      title: "WEEK 5–8 (Intensity Phase)",
      days: [
        {
            title: "DAY 1 – SQUAT",
            exercises: [
              { name: "Squat", details: "5x4 @75–85%", intensity: true },
              { name: "Pause Squat", details: "3x3" },
              { name: "RDL", details: "3x6" },
              { name: "Walking Lunges", details: "3x12" },
              { name: "Leg Press", details: "3x15" },
              { name: "Abs", details: "3x15" }
            ]
        },
        {
            title: "DAY 2 – BENCH",
            exercises: [
              { name: "Bench Press", details: "5x4 @75–85%", intensity: true },
              { name: "Close Grip Bench", details: "4x4" },
              { name: "Incline DB Press", details: "3x8" },
              { name: "Weighted Dips", details: "3x8" },
              { name: "Cable Flys", details: "3x12" },
              { name: "Overhead Tricep Ext", details: "3x12" }
            ]
        },
        {
            title: "DAY 3 – DEADLIFT",
            exercises: [
              { name: "Deadlift", details: "5x3 @75–85%", intensity: true },
              { name: "Deficit Deadlift", details: "3x3" },
              { name: "Barbell Row", details: "3x6" },
              { name: "Weighted Pullups", details: "3x8" },
              { name: "Lat Pulldown", details: "3x12" },
              { name: "Barbell Curl", details: "3x10" }
            ]
        },
        {
            title: "DAY 4 – BENCH / SHOULDERS",
            exercises: [
              { name: "Bench Press", details: "5x3 @75–80%", intensity: true },
              { name: "Overhead Press", details: "4x4" },
              { name: "DB Shoulder Press", details: "3x8" },
              { name: "Lateral Raise", details: "3x15" },
              { name: "Face Pulls", details: "3x15" },
              { name: "Skull Crushers", details: "3x12" }
            ]
        },
        {
            title: "DAY 5 – LEGS",
            exercises: [
              { name: "Front Squat", details: "4x4" },
              { name: "Bulgarian Split Squat", details: "3x10" },
              { name: "Hack Squat", details: "3x10" },
              { name: "Leg Extension", details: "3x15" },
              { name: "Hamstring Curl", details: "3x12" },
              { name: "Calf Raises", details: "4x15" }
            ]
        },
        {
            title: "DAY 6 – BACK / ARMS",
            exercises: [
              { name: "Weighted Pullups", details: "4x6" },
              { name: "T-Bar Row", details: "3x8" },
              { name: "Seated Row", details: "3x10" },
              { name: "Lat Pulldown", details: "3x12" },
              { name: "Barbell Curl", details: "3x8" },
              { name: "Hammer Curl", details: "3x10" },
              { name: "Rope Pushdowns", details: "3x12" }
            ]
        }
      ]
    },
    {
        title: "WEEK 9–11 (Peaking Phase)",
        days: [
          {
              title: "DAY 1 – SQUAT",
              exercises: [
                { name: "Squat", details: "5x2 @80–90%", intensity: true },
                { name: "Pause Squat", details: "3x2" },
                { name: "RDL", details: "3x4" },
                { name: "Walking Lunges", details: "3x10" },
                { name: "Leg Press", details: "3x12" },
                { name: "Abs", details: "3x15" }
              ]
          },
          {
              title: "DAY 2 – BENCH",
              exercises: [
                { name: "Bench Press", details: "5x2 @80–90%", intensity: true },
                { name: "Close Grip Bench", details: "4x2" },
                { name: "Incline DB Press", details: "3x6" },
                { name: "Weighted Dips", details: "3x6" },
                { name: "Cable Flys", details: "3x12" },
                { name: "Tricep Pushdowns", details: "3x12" }
              ]
          },
          {
              title: "DAY 3 – DEADLIFT",
              exercises: [
                { name: "Deadlift", details: "5x2 @80–90%", intensity: true },
                { name: "Deficit Deadlift", details: "3x2" },
                { name: "Barbell Row", details: "3x6" },
                { name: "Weighted Pullups", details: "3x6" },
                { name: "Lat Pulldown", details: "3x10" },
                { name: "Barbell Curl", details: "3x8" }
              ]
          },
          {
              title: "DAY 4 – BENCH / SHOULDERS",
              exercises: [
                { name: "Bench Press", details: "5x2 @80–85%", intensity: true },
                { name: "Overhead Press", details: "4x2" },
                { name: "DB Shoulder Press", details: "3x6" },
                { name: "Lateral Raise", details: "3x12" },
                { name: "Face Pulls", details: "3x12" },
                { name: "Skull Crushers", details: "3x10" }
              ]
          },
          {
              title: "DAY 5 – LEGS",
              exercises: [
                { name: "Front Squat", details: "4x2" },
                { name: "Bulgarian Split Squat", details: "3x8" },
                { name: "Hack Squat", details: "3x8" },
                { name: "Leg Extension", details: "3x12" },
                { name: "Hamstring Curl", details: "3x10" },
                { name: "Calf Raises", details: "4x12" }
              ]
          },
          {
              title: "DAY 6 – BACK / ARMS",
              exercises: [
                { name: "Weighted Pullups", details: "4x5" },
                { name: "T-Bar Row", details: "3x6" },
                { name: "Seated Row", details: "3x8" },
                { name: "Lat Pulldown", details: "3x10" },
                { name: "Barbell Curl", details: "3x6" },
                { name: "Hammer Curl", details: "3x8" },
                { name: "Rope Pushdowns", details: "3x10" }
              ]
          }
        ]
    }
  ],
  notes: [
      { text: "% are based on Training Max (90% of true 1RM)", icon: "✅" },
      { text: "Progress weekly by adding 2.5–5kg as able", icon: "✅" },
      { text: "Prioritize form > ego", icon: "⚠️" },
      { text: "Recovery: Sleep + eat enough", icon: "✅" }
  ]
};

const CollapsibleCard = ({ week, theme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      className={`rounded-2xl backdrop-blur-lg transition-all duration-300 overflow-hidden ${
        theme === 'dark'
          ? 'bg-slate-800/50 border border-cyan-500/20 hover:border-cyan-500/40'
          : 'bg-white/70 border border-orange-200/50 hover:border-orange-300/60'
      }`}
    >
      <motion.div
        layout
        className={`flex items-center justify-between p-4 cursor-pointer ${
          theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-purple-600' : 'bg-gradient-to-r from-orange-400 to-red-500'
        }`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
      >
        <h3 className="text-lg font-bold text-white tracking-wider">{week.title}</h3>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="text-white" />
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {week.days.map((day, index) => (
                <div key={index} className="space-y-3">
                  <h4 className={`font-bold text-lg ${
                      theme === 'dark' ? 'text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500' : 'text-orange-600'
                  }`}>
                    {day.title}
                  </h4>
                  <ul className="space-y-2">
                    {day.exercises.map((ex, i) => (
                      <li key={i} className="flex items-start">
                        <Dumbbell className={`w-4 h-4 mr-3 mt-1 flex-shrink-0 ${theme === 'dark' ? 'text-cyan-400' : 'text-orange-500'}`} />
                        <span className={`${theme === 'dark' ? 'text-cyan-200' : 'text-gray-700'}`}>
                          {ex.name}: <span className="text-sm opacity-80">{ex.details}</span>
                          {ex.intensity && <span className="ml-2">🔥</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};


export default function Powerlifting() {
    const { theme } = useTheme();

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className={`text-4xl md:text-5xl font-luxury font-bold mb-2 ${
          theme === 'dark'
            ? 'bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent'
        }`}>
          {program.title}
        </h1>
        <div className={`w-32 h-1 mx-auto mt-4 rounded-full ${
            theme === 'dark' ? 'bg-gradient-to-r from-cyan-500 to-purple-600' : 'bg-gradient-to-r from-orange-400 to-red-500'
        }`}></div>
      </motion.div>

      <div className="space-y-6">
        {program.weeks.map((week, index) => (
          <motion.div
            key={week.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
          >
            <CollapsibleCard week={week} theme={theme} />
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className={`p-6 rounded-2xl backdrop-blur-lg ${
            theme === 'dark'
            ? 'bg-gradient-to-tr from-slate-800/50 to-cyan-900/50 border border-cyan-500/20'
            : 'bg-gradient-to-tr from-orange-100/70 to-yellow-100/70 border border-orange-200/50'
        }`}
      >
        <h3 className={`text-2xl font-elegant font-bold mb-4 ${
            theme === 'dark' ? 'text-cyan-300' : 'text-orange-600'
        }`}>
            NOTES
        </h3>
        <div className="space-y-3">
            {program.notes.map((note, index) => (
                <div key={index} className="flex items-start">
                    <span className="mr-3 text-lg">{note.icon}</span>
                    <p className={` ${theme === 'dark' ? 'text-gray-300' : 'text-gray-800'}`}>{note.text}</p>
                </div>
            ))}
        </div>
      </motion.div>
    </div>
  );
}
