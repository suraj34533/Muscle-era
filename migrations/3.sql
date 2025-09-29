
CREATE TABLE user_powerlifting_maxes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  bench_max REAL,
  squat_max REAL,
  deadlift_max REAL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_workout_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  exercise_id INTEGER NOT NULL,
  weight_used REAL,
  sets_completed INTEGER,
  reps_completed INTEGER,
  workout_date DATE NOT NULL,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE attendance ADD COLUMN session_duration INTEGER;
ALTER TABLE attendance ADD COLUMN is_checked_out BOOLEAN DEFAULT 0;
