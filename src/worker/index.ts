import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono<{ Bindings: Env }>();

// CORS middleware
app.use("*", async (c, next) => {
  await next();
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
});

// Attendance APIs
app.post("/api/attendance/checkin", zValidator("json", z.object({
  userId: z.number()
})), async (c) => {
  const { userId } = c.req.valid("json");
  const today = new Date().toISOString().split('T')[0];
  
  // Check if already checked in today
  const existing = await c.env.DB.prepare(`
    SELECT * FROM attendance 
    WHERE user_id = ? AND date = ? AND check_out_time IS NULL
  `).bind(userId, today).first();
  
  if (existing) {
    return c.json({ error: "Already checked in today" }, 400);
  }
  
  const checkInTime = new Date().toISOString();
  
  await c.env.DB.prepare(`
    INSERT INTO attendance (user_id, check_in_time, date, is_checked_out)
    VALUES (?, ?, ?, 0)
  `).bind(userId, checkInTime, today).run();
  
  return c.json({ success: true, checkInTime });
});

app.post("/api/attendance/checkout", zValidator("json", z.object({
  userId: z.number()
})), async (c) => {
  const { userId } = c.req.valid("json");
  const today = new Date().toISOString().split('T')[0];
  
  // Find today's check-in record
  const attendance = await c.env.DB.prepare(`
    SELECT * FROM attendance 
    WHERE user_id = ? AND date = ? AND check_out_time IS NULL
  `).bind(userId, today).first();
  
  if (!attendance) {
    return c.json({ error: "No active check-in found" }, 400);
  }
  
  const checkOutTime = new Date().toISOString();
  const checkInTime = new Date(attendance.check_in_time as string);
  const sessionDuration = Math.floor((new Date().getTime() - checkInTime.getTime()) / 1000 / 60); // minutes
  
  await c.env.DB.prepare(`
    UPDATE attendance 
    SET check_out_time = ?, is_checked_out = 1, session_duration = ?
    WHERE id = ?
  `).bind(checkOutTime, sessionDuration, attendance.id).run();
  
  return c.json({ success: true, checkOutTime, sessionDuration });
});

app.get("/api/attendance/status/:userId", async (c) => {
  const userId = parseInt(c.req.param("userId"));
  const today = new Date().toISOString().split('T')[0];
  
  const attendance = await c.env.DB.prepare(`
    SELECT * FROM attendance 
    WHERE user_id = ? AND date = ? 
    ORDER BY check_in_time DESC LIMIT 1
  `).bind(userId, today).first();
  
  const isCheckedIn = attendance && !attendance.check_out_time;
  
  return c.json({ 
    isCheckedIn,
    checkInTime: attendance?.check_in_time || null,
    sessionDuration: attendance?.session_duration || null
  });
});

app.get("/api/attendance/history/:userId", async (c) => {
  const userId = parseInt(c.req.param("userId"));
  
  const results = await c.env.DB.prepare(`
    SELECT * FROM attendance 
    WHERE user_id = ? 
    ORDER BY date DESC, check_in_time DESC 
    LIMIT 30
  `).bind(userId).all();
  
  return c.json(results.results);
});

app.get("/api/attendance/stats", async (c) => {
  const today = new Date().toISOString().split('T')[0];
  
  // Today's check-ins
  const todayCheckins = await c.env.DB.prepare(`
    SELECT COUNT(*) as count FROM attendance WHERE date = ?
  `).bind(today).first();
  
  // Currently in gym
  const currentlyIn = await c.env.DB.prepare(`
    SELECT COUNT(*) as count FROM attendance 
    WHERE date = ? AND check_out_time IS NULL
  `).bind(today).first();
  
  // This month's total
  const thisMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
  const monthlyTotal = await c.env.DB.prepare(`
    SELECT COUNT(DISTINCT user_id) as count FROM attendance 
    WHERE date LIKE ?
  `).bind(`${thisMonth}%`).first();
  
  return c.json({
    todayCheckins: todayCheckins?.count || 0,
    currentlyInGym: currentlyIn?.count || 0,
    monthlyUniqueMembers: monthlyTotal?.count || 0
  });
});

// Members API
app.get("/api/members", async (c) => {
  const results = await c.env.DB.prepare(`
    SELECT u.*, m.membership_type, m.start_date, m.end_date, m.payment_status
    FROM users u
    LEFT JOIN members m ON u.id = m.user_id
    WHERE u.role = 'member' AND u.is_active = 1
    ORDER BY u.created_at DESC
  `).all();
  
  return c.json(results.results);
});

app.get("/api/members/count", async (c) => {
  const result = await c.env.DB.prepare(`
    SELECT COUNT(*) as count FROM users 
    WHERE role = 'member' AND is_active = 1
  `).first();
  
  return c.json({ count: result?.count || 0 });
});

// Powerlifting Program API
app.get("/api/powerlifting/program", async (c) => {
  const program = await c.env.DB.prepare(`
    SELECT * FROM powerlifting_programs WHERE id = 1
  `).first();
  
  if (!program) {
    return c.json({ error: "Program not found" }, 404);
  }
  
  const weeks = await c.env.DB.prepare(`
    SELECT * FROM powerlifting_weeks WHERE program_id = ? ORDER BY week_number
  `).bind(program.id).all();
  
  return c.json({ program, weeks: weeks.results });
});

app.get("/api/powerlifting/week/:weekId", async (c) => {
  const weekId = parseInt(c.req.param("weekId"));
  
  const week = await c.env.DB.prepare(`
    SELECT * FROM powerlifting_weeks WHERE id = ?
  `).bind(weekId).first();
  
  if (!week) {
    return c.json({ error: "Week not found" }, 404);
  }
  
  const days = await c.env.DB.prepare(`
    SELECT * FROM powerlifting_days WHERE week_id = ? ORDER BY day_number
  `).bind(weekId).all();
  
  const daysWithExercises = await Promise.all(
    (days.results as any[]).map(async (day) => {
      const exercises = await c.env.DB.prepare(`
        SELECT * FROM powerlifting_exercises 
        WHERE day_id = ? ORDER BY order_number
      `).bind(day.id).all();
      
      return { ...day, exercises: exercises.results };
    })
  );
  
  return c.json({ week, days: daysWithExercises });
});

// User workout maxes API
app.get("/api/user/:userId/maxes", async (c) => {
  const userId = parseInt(c.req.param("userId"));
  
  const maxes = await c.env.DB.prepare(`
    SELECT * FROM user_powerlifting_maxes WHERE user_id = ? ORDER BY created_at DESC LIMIT 1
  `).bind(userId).first();
  
  return c.json(maxes || { bench_max: 0, squat_max: 0, deadlift_max: 0 });
});

app.post("/api/user/:userId/maxes", zValidator("json", z.object({
  benchMax: z.number().optional(),
  squatMax: z.number().optional(),
  deadliftMax: z.number().optional()
})), async (c) => {
  const userId = parseInt(c.req.param("userId"));
  const { benchMax, squatMax, deadliftMax } = c.req.valid("json");
  
  // Check if maxes exist
  const existing = await c.env.DB.prepare(`
    SELECT * FROM user_powerlifting_maxes WHERE user_id = ?
  `).bind(userId).first();
  
  if (existing) {
    await c.env.DB.prepare(`
      UPDATE user_powerlifting_maxes 
      SET bench_max = COALESCE(?, bench_max),
          squat_max = COALESCE(?, squat_max), 
          deadlift_max = COALESCE(?, deadlift_max),
          updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ?
    `).bind(benchMax, squatMax, deadliftMax, userId).run();
  } else {
    await c.env.DB.prepare(`
      INSERT INTO user_powerlifting_maxes (user_id, bench_max, squat_max, deadlift_max)
      VALUES (?, ?, ?, ?)
    `).bind(userId, benchMax || 0, squatMax || 0, deadliftMax || 0).run();
  }
  
  return c.json({ success: true });
});

// Classes API
app.get("/api/classes", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT * FROM classes").all();
  const schedule = (results as any[]).reduce((acc, curr) => {
    if (!acc[curr.day]) {
      acc[curr.day] = [];
    }
    acc[curr.day].push(curr);
    return acc;
  }, {} as { [key: string]: any[] });

  return c.json(schedule);
});

export default app;
