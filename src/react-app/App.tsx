import { BrowserRouter as Router, Routes, Route } from "react-router";
import { ThemeProvider } from "@/react-app/contexts/ThemeContext";
import { AuthProvider } from "@/react-app/contexts/AuthContext";
import Layout from "@/react-app/components/Layout";
import HomePage from "@/react-app/pages/Home";
import LoginPage from "@/react-app/pages/Login";
import DashboardPage from "@/react-app/pages/Dashboard";
import AttendancePage from "@/react-app/pages/Attendance";
import MembersPage from "@/react-app/pages/Members";
import WorkoutsPage from "@/react-app/pages/Workouts";
import ProgressPage from "@/react-app/pages/Progress";
import BookingPage from "@/react-app/pages/Booking";
import MembershipPage from "@/react-app/pages/Membership";
import CalculatorsPage from "@/react-app/pages/Calculators";
import ProfilePage from "@/react-app/pages/Profile";
import PowerliftingPage from "@/react-app/pages/Powerlifting";
import ProtectedRoute from "@/react-app/components/ProtectedRoute";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/workouts" 
                element={
                  <ProtectedRoute>
                    <WorkoutsPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/progress" 
                element={
                  <ProtectedRoute>
                    <ProgressPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/booking" 
                element={
                  <ProtectedRoute>
                    <BookingPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/membership" 
                element={
                  <ProtectedRoute>
                    <MembershipPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/calculators" 
                element={
                  <ProtectedRoute>
                    <CalculatorsPage />
                  </ProtectedRoute>
                } 
              />
               <Route 
                path="/powerlifting" 
                element={
                  <ProtectedRoute>
                    <PowerliftingPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/attendance" 
                element={
                  <ProtectedRoute>
                    <AttendancePage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/members" 
                element={
                  <ProtectedRoute allowedRoles={['manager']}>
                    <MembersPage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </Layout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}
