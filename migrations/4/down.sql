
DELETE FROM powerlifting_exercises WHERE day_id IN (SELECT id FROM powerlifting_days WHERE week_id = 1);
DELETE FROM powerlifting_days WHERE week_id = 1;
DELETE FROM powerlifting_weeks WHERE program_id = 1;
