-- Create classes table
CREATE TABLE classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  instructor TEXT NOT NULL,
  time TEXT NOT NULL,
  day TEXT NOT NULL,
  duration INTEGER NOT NULL,
  capacity INTEGER NOT NULL,
  enrolled INTEGER NOT NULL,
  level TEXT NOT NULL,
  description TEXT NOT NULL,
  color TEXT NOT NULL,
  icon TEXT NOT NULL
);

-- Insert data into classes table
INSERT INTO classes (id, name, instructor, time, day, duration, capacity, enrolled, level, description, color, icon) VALUES
('1', 'Morning Yoga Flow', 'Sarah Chen', '07:00', 'Monday', 60, 20, 15, 'Beginner', 'Start your week with gentle yoga movements and breathing exercises.', 'from-green-500 to-teal-600', '🧘‍♀️'),
('2', 'CrossFit Intensity', 'Mike Johnson', '18:00', 'Monday', 45, 15, 12, 'Advanced', 'High-intensity functional movements for serious athletes.', 'from-red-500 to-orange-600', '🏋️‍♂️'),
('3', 'Zumba Party', 'Maria Rodriguez', '19:00', 'Tuesday', 50, 25, 20, 'Beginner', 'Dance your way to fitness with Latin-inspired moves.', 'from-pink-500 to-rose-600', '💃'),
('4', 'Boxing Fundamentals', 'Alex Thompson', '20:00', 'Tuesday', 45, 12, 8, 'Intermediate', 'Learn proper boxing technique and improve cardiovascular fitness.', 'from-yellow-500 to-orange-600', '🥊'),
('5', 'Powerlifting Basics', 'David Wilson', '17:30', 'Wednesday', 75, 10, 7, 'Intermediate', 'Master the big three: squat, bench press, and deadlift.', 'from-purple-500 to-indigo-600', '💪'),
('6', 'Muay Thai Training', 'Kamon Srisai', '19:30', 'Thursday', 60, 15, 11, 'Advanced', 'Traditional Thai boxing techniques and conditioning.', 'from-blue-500 to-cyan-600', '🥋'),
('7', 'Yoga & Meditation', 'Emma Davis', '18:30', 'Friday', 75, 18, 14, 'Beginner', 'Unwind with restorative yoga and guided meditation.', 'from-green-500 to-teal-600', '🧘‍♀️'),
('8', 'Weekend Warriors CrossFit', 'Chris Martinez', '10:00', 'Saturday', 60, 20, 16, 'Intermediate', 'High-energy weekend workout to kickstart your day.', 'from-red-500 to-orange-600', '🏋️‍♂️'),
('9', 'Boxing & Conditioning', 'Alex Thompson', '11:30', 'Saturday', 50, 12, 9, 'Advanced', 'Intensive boxing workout with strength conditioning.', 'from-yellow-500 to-orange-600', '🥊'),
('10', 'Sunday Stretch & Flow', 'Sarah Chen', '09:00', 'Sunday', 60, 22, 18, 'Beginner', 'Gentle yoga flow perfect for recovery and relaxation.', 'from-green-500 to-teal-600', '🧘‍♀️');
