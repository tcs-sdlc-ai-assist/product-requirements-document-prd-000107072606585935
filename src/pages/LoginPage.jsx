import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card, Button, FormField, Alert } from '../components/ui';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    const result = await login(username.trim(), password);
    setLoading(false);

    if (result.success) {
      const { role } = result.data;
      navigate(role === 'admin' ? '/dashboard' : '/posts', { replace: true });
    } else {
      setError(result.error || 'Invalid username or password.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <Card.Header>
          <h2 className="text-2xl font-semibold">Sign In</h2>
          <p className="text-sm text-foreground-muted mt-1">
            Welcome back to the Blog Platform
          </p>
        </Card.Header>

        <Card.Body>
          {error && (
            <Alert variant="error" message={error} onDismiss={() => setError('')} className="mb-4" />
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              label="Username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
            <FormField
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
            <Button type="submit" variant="primary" loading={loading} className="w-full">
              Sign In
            </Button>
          </form>

          <div className="mt-4 p-3 rounded-md bg-surface-raised border border-border">
            <p className="text-xs text-foreground-muted">
              <span className="font-medium">Demo credentials:</span>{' '}
              <code className="text-primary-600">admin</code> /{' '}
              <code className="text-primary-600">admin</code>
            </p>
          </div>
        </Card.Body>

        <Card.Footer>
          <p className="text-sm text-foreground-muted text-center">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Register
            </Link>
          </p>
        </Card.Footer>
      </Card>
    </div>
  );
}