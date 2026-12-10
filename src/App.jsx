import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/layout/Layout'

import Home from './pages/public/Home'
import Jobs from './pages/public/Jobs'
import JobDetail from './pages/public/JobDetail'
import Companies from './pages/public/Companies'
import About from './pages/public/About'
import Contact from './pages/public/Contact'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import CandidateDashboard from './pages/candidate/Dashboard'
import EmployerDashboard from './pages/employer/Dashboard'
import AdminDashboard from './pages/admin/Dashboard'
import AdminLogin from './pages/admin/AdminLogin'
import AdminUsers from './pages/admin/Users'
import AdminJobs from './pages/admin/Jobs'
import AdminCompanies from './pages/admin/Companies'
import AdminReports from './pages/admin/Reports'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Yuklanmoqda...</div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function AdminGuard({ children }) {
  const { user, loading, isAdmin } = useAuth()
  if (loading) return <div style={{ padding: '4rem', textAlign: 'center' }}>Yuklanmoqda...</div>
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Admin login - alohida, Layout siz */}
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="companies" element={<Companies />} />
        <Route path="companies/:id" element={<Companies />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<About />} />
        <Route path="categories" element={<Jobs />} />
        <Route path="privacy" element={<About />} />
        <Route path="terms" element={<About />} />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<Login />} />

        <Route path="candidate" element={<ProtectedRoute roles={['job_seeker']}><CandidateDashboard /></ProtectedRoute>} />
        <Route path="candidate/*" element={<ProtectedRoute roles={['job_seeker']}><CandidateDashboard /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><CandidateDashboard /></ProtectedRoute>} />

        <Route path="employer" element={<ProtectedRoute roles={['employer']}><EmployerDashboard /></ProtectedRoute>} />
        <Route path="employer/*" element={<ProtectedRoute roles={['employer']}><EmployerDashboard /></ProtectedRoute>} />

        {/* Admin - faqat /admin orqali, public login orqali emas */}
        <Route path="admin" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
        <Route path="admin/users" element={<AdminGuard><AdminUsers /></AdminGuard>} />
        <Route path="admin/jobs" element={<AdminGuard><AdminJobs /></AdminGuard>} />
        <Route path="admin/companies" element={<AdminGuard><AdminCompanies /></AdminGuard>} />
        <Route path="admin/reports" element={<AdminGuard><AdminReports /></AdminGuard>} />
        <Route path="admin/*" element={<AdminGuard><AdminDashboard /></AdminGuard>} />

        <Route path="*" element={
          <div style={{ padding: '4rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 700 }}>404</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>Sahifa topilmadi</p>
            <a href="/" className="btn btn-primary">Bosh sahifaga</a>
          </div>
        } />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
