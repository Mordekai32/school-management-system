import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';   // <-- add useAuth here
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import Students from './pages/Students';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import Fees from './pages/Fees';
import MyAttendance from './pages/MyAttendance';
import MyMarks from './pages/MyMarks';
import MyFees from './pages/MyFees';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Role-based root redirect */}
          <Route path="/" element={
            <PrivateRoute>
              <RoleBasedRedirect />
            </PrivateRoute>
          } />
          
          {/* Admin routes */}
          <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/students" element={<PrivateRoute><Students /></PrivateRoute>} />
          <Route path="/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
          <Route path="/marks" element={<PrivateRoute><Marks /></PrivateRoute>} />
          <Route path="/fees" element={<PrivateRoute><Fees /></PrivateRoute>} />
          
          {/* Teacher routes */}
          <Route path="/teacher" element={<PrivateRoute><TeacherDashboard /></PrivateRoute>} />
          <Route path="/teacher/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
          <Route path="/teacher/marks" element={<PrivateRoute><Marks /></PrivateRoute>} />
          
          {/* Student routes */}
          <Route path="/student" element={<PrivateRoute><StudentDashboard /></PrivateRoute>} />
          <Route path="/student/attendance" element={<PrivateRoute><MyAttendance /></PrivateRoute>} />
          <Route path="/student/marks" element={<PrivateRoute><MyMarks /></PrivateRoute>} />
          <Route path="/student/fees" element={<PrivateRoute><MyFees /></PrivateRoute>} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

// Helper component to redirect based on role
function RoleBasedRedirect() {
  const { user } = useAuth();   // now useAuth is imported
  if (!user) return <Navigate to="/login" />;
  
  switch (user.role) {
    case 'admin':
      return <Navigate to="/admin" />;
    case 'teacher':
      return <Navigate to="/teacher" />;
    case 'student':
      return <Navigate to="/student" />;
    default:
      return <Navigate to="/login" />;
  }
}

export default App;