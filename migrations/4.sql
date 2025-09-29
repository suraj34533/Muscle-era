
-- Insert Week 1 data
INSERT INTO powerlifting_weeks (program_id, week_number, focus) VALUES (1, 1, 'Foundation Building - 75% intensity');

-- Week 1 Days
INSERT INTO powerlifting_days (week_id, day_number, day_name, focus) VALUES 
(1, 1, 'Day One - Squat Focus', 'Lower Body Strength'),
(1, 2, 'Day Two - Bench Focus', 'Upper Body Push'),
(1, 3, 'Day Three - Deadlift Focus', 'Upper Body Pull'),
(1, 4, 'Day Four - Bench Variation', 'Upper Body Push & Shoulders'),
(1, 5, 'Day Five - Squat Variation', 'Lower Body Accessory'),
(1, 6, 'Day Six - Push/Pull', 'Upper Body Balance');

-- Week 1 Day 1 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(1, 'Squat', 3, '8', 75.0, 1, 'compound', 1),
(1, 'Paused Squat', 3, '3', 55.0, 1, 'compound', 2),
(1, 'Dumbbell RDL', 4, '12', NULL, 0, 'bodybuilding', 3),
(1, 'Leg Press', 4, '10', NULL, 0, 'bodybuilding', 4),
(1, 'Leg Extensions', 3, '15', NULL, 0, 'bodybuilding', 5),
(1, 'Hamstring Curls', 3, '15', NULL, 0, 'bodybuilding', 6),
(1, 'Goblet Squats', 4, '8', NULL, 0, 'bodybuilding', 7),
(1, 'Calf Raises', 3, '20', NULL, 0, 'bodybuilding', 8);

-- Week 1 Day 2 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(2, 'Bench Press', 3, '8', 75.0, 1, 'compound', 1),
(2, 'Incline Bench', 3, '10', 52.5, 1, 'compound', 2),
(2, 'Incline Dumbbell Bench', 4, '10', NULL, 0, 'bodybuilding', 3),
(2, 'Weighted Dips', 4, '12', NULL, 0, 'bodybuilding', 4),
(2, 'Machine Chest Fly', 3, '12', NULL, 0, 'bodybuilding', 5),
(2, 'EZ Bar Skullcrusher', 4, '15', NULL, 0, 'bodybuilding', 6),
(2, 'Straight Bar Pushdowns', 3, 'Failure', NULL, 0, 'bodybuilding', 7);

-- Week 1 Day 3 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(3, 'Deadlift', 3, '6', 77.5, 1, 'compound', 1),
(3, 'Deficit Deadlifts', 2, '8', 50.0, 1, 'compound', 2),
(3, 'Barbell Row', 4, '8', NULL, 0, 'bodybuilding', 3),
(3, 'Cable Row', 3, '12', NULL, 0, 'bodybuilding', 4),
(3, 'Hammer Strength Row', 4, '8', NULL, 0, 'bodybuilding', 5),
(3, 'Wide Grip Pulldowns', 3, '12', NULL, 0, 'bodybuilding', 6),
(3, 'Alternating Bicep Curls', 3, 'Failure', NULL, 0, 'bodybuilding', 7),
(3, 'Rope Hammer Curls', 2, 'Failure', NULL, 0, 'bodybuilding', 8);

-- Week 1 Day 4 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(4, 'Bench Press', 3, '4', 77.5, 1, 'compound', 1),
(4, 'Standing OHP', 3, '5', 40.0, 0, 'bodybuilding', 2),
(4, 'Arnold Press (Superset)', 4, '10', NULL, 0, 'bodybuilding', 3),
(4, 'Lateral Raises (Superset)', 4, '8', NULL, 0, 'bodybuilding', 4),
(4, 'Cable Upright Rows', 3, '12', NULL, 0, 'bodybuilding', 5),
(4, 'Rear Delt Fly', 4, '10', NULL, 0, 'bodybuilding', 6),
(4, '45lb Plate Raise (Superset)', 3, '15', NULL, 0, 'bodybuilding', 7),
(4, 'Cable Lateral Raise (Superset)', 3, '8', NULL, 0, 'bodybuilding', 8);

-- Week 1 Day 5 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(5, 'Squat', 3, '4', 72.5, 1, 'compound', 1),
(5, 'Dumbbell Lunges', 4, '12', NULL, 0, 'bodybuilding', 2),
(5, 'Romanian Deadlift', 4, '8', NULL, 0, 'bodybuilding', 3),
(5, 'Leg Extension Hold', 4, '6', NULL, 0, 'bodybuilding', 4),
(5, 'Weighted Step Ups', 3, '12', NULL, 0, 'bodybuilding', 5),
(5, 'Single Leg Squats', 4, '15', NULL, 0, 'bodybuilding', 6),
(5, 'Hyper Extensions', 3, '12', NULL, 0, 'bodybuilding', 7);

-- Week 1 Day 6 Exercises
INSERT INTO powerlifting_exercises (day_id, exercise_name, sets, reps, percentage, is_compound, category, order_number) VALUES
(6, 'Flat Dumbbell Bench', 4, '10', NULL, 0, 'bodybuilding', 1),
(6, 'V-Bar Pullups', 4, '8', NULL, 0, 'bodybuilding', 2),
(6, 'Incline Dumbbell Fly', 3, '8', NULL, 0, 'bodybuilding', 3),
(6, 'Close Grip Pulldown', 4, '12', NULL, 0, 'bodybuilding', 4),
(6, 'T-Bar Row', 3, '10', NULL, 0, 'bodybuilding', 5),
(6, 'Hammer Strength Press', 4, '8', NULL, 0, 'bodybuilding', 6),
(6, 'Dumbbell Incline Seal Row', 4, '10', NULL, 0, 'bodybuilding', 7),
(6, 'Incline Alternating Dumbbell Curl', 4, '12', NULL, 0, 'bodybuilding', 8);

-- Insert remaining weeks (2-11) with sample data structure
INSERT INTO powerlifting_weeks (program_id, week_number, focus) VALUES 
(1, 2, 'Progression - 77.5% intensity with dropsets'),
(1, 3, 'Heavy Singles - 85% testing week'),
(1, 4, 'Peaking - 87.5% intensity'),
(1, 5, 'Peak Strength - 90% intensity'),
(1, 6, 'Max Testing - 92.5% intensity'),
(1, 7, 'Volume Reduction - 82.5% intensity'),
(1, 8, 'Pre-Peak - 77.5% intensity'),
(1, 9, 'Peak Power - 82.5% intensity'),
(1, 10, 'Competition Prep - 85% intensity'),
(1, 11, 'Taper - 87.5% intensity');
