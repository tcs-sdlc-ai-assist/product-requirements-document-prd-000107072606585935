import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BlogListPage from './pages/BlogListPage';
import BlogCreatePage from './pages/BlogCreatePage';
import BlogEditPage from './pages/BlogEditPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import UserManagementPage from './pages/UserManagementPage';

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Protected routes (any authenticated user) */}
      <Route
        path="/posts"
        element={
          <ProtectedRoute>
            <Layout>
              <BlogListPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts/new"
        element={
          <ProtectedRoute>
            <Layout>
              <BlogCreatePage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts/:id"
        element={
          <ProtectedRoute>
            <Layout>
              <BlogDetailPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/posts/:id/edit"
        element={
          <ProtectedRoute>
            <Layout>
              <BlogEditPage />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin-only routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute requiredRole="admin">
            <Layout>
              <AdminDashboardPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute requiredRole="admin">
            <Layout>
              <UserManagementPage />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}