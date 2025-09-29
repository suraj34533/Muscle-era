import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const StarField = () => {
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 10 + 10,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"></div>
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
};

const SunClouds = () => {
  const clouds = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.random() * 120 - 20,
    y: Math.random() * 30 + 10,
    scale: Math.random() * 0.5 + 0.5,
    duration: Math.random() * 30 + 40,
  }));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-white to-orange-50"></div>
      
      {/* Sun */}
      <motion.div
        className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full shadow-2xl shadow-orange-300/50"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: {
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          },
          scale: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className="absolute w-2 h-8 bg-gradient-to-t from-yellow-400 to-orange-300 rounded-full"
            style={{
              top: '-16px',
              left: '50%',
              transformOrigin: '50% 80px',
              transform: `translateX(-50%) rotate(${i * 30}deg)`,
            }}
          />
        ))}
      </motion.div>

      {/* Clouds */}
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute"
          style={{
            left: `${cloud.x}%`,
            top: `${cloud.y}%`,
            transform: `scale(${cloud.scale})`,
          }}
          animate={{
            x: [0, 50, 0],
          }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative">
            <div className="w-16 h-8 bg-white/70 rounded-full"></div>
            <div className="w-12 h-6 bg-white/70 rounded-full absolute -top-2 left-2"></div>
            <div className="w-8 h-4 bg-white/70 rounded-full absolute -top-1 right-1"></div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default function AnimatedBackground() {
  const { theme } = useTheme();
  
  return (
    <>
      {theme === 'dark' ? <StarField /> : <SunClouds />}
    </>
  );
}
