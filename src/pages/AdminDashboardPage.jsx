import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../data/userStorage';
import { getPosts } from '../data/postStorage';
import { Card, LoadingSpinner } from '../components/ui';

function StatCard({ icon, label, value, trend }) {
  return (
    <Card className="flex items-start gap-4 p-5">
      <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary-50 dark:bg-primary-950 flex items-center justify-center text-primary-600 dark:text-primary-400">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground-muted">{label}</p>
        <p className="text-2xl font-semibold text-foreground mt-0.5">{value}</p>
        {trend && (
          <p className="text-xs text-foreground-muted mt-1">{trend}</p>
        )}
      </div>
    </Card>
  );
}

function BarChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-sm text-foreground-muted text-center py-8">No data to display</p>;
  }

  const maxValue = Math.max(...data.map((d) => d.count), 1);
  const barWidth = Math.max(24, Math.min(48, 300 / data.length));

  return (
    <div className="flex items-end gap-3 h-40 px-2">
      {data.map((item) => (
        <div key={item.label} className="flex flex-col items-center gap-1 flex-1" style={{ maxWidth: barWidth + 32 }}>
          <span className="text-xs text-foreground-muted font-medium">{item.count}</span>
          <div
            className="w-full bg-primary-500 rounded-t-sm transition-all duration-300"
            style={{ height: `${Math.max(4, (item.count / maxValue) * 100)}%` }}
          />
          <span className="text-xs text-foreground-muted truncate w-full text-center">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const users = getUsers();
    const posts = getPosts();
    const today = new Date().toDateString();

    setStats({
      totalUsers: users.length,
      totalPosts: posts.length,
      postsToday: posts.filter((p) => new Date(p.createdAt).toDateString() === today).length,
      activeUsers: [...new Set(posts.map((p) => p.author))].length,
      postsPerUser: users
        .filter((u) => u.role === 'user')
        .map((u) => ({
          label: u.username,
          count: posts.filter((p) => p.author === u.username).length,
        })),
      recentPosts: posts
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    });
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-foreground-muted mt-1">
          Welcome back, {currentUser?.username}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          }
          label="Total Users"
          value={stats.totalUsers}
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          }
          label="Total Posts"
          value={stats.totalPosts}
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          }
          label="Posts Today"
          value={stats.postsToday}
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          }
          label="Active Authors"
          value={stats.activeUsers}
        />
      </div>

      {/* Chart + Recent Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold">Posts Per User</h3>
          </Card.Header>
          <Card.Body>
            <BarChart data={stats.postsPerUser} />
          </Card.Body>
        </Card>

        <Card>
          <Card.Header>
            <h3 className="text-lg font-semibold">Recent Posts</h3>
          </Card.Header>
          <Card.Body>
            {stats.recentPosts.length === 0 ? (
              <p className="text-sm text-foreground-muted py-4 text-center">No posts yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {stats.recentPosts.map((post) => (
                  <li key={post.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-foreground truncate">{post.title}</p>
                    <p className="text-xs text-foreground-muted mt-0.5">
                      by {post.author} &middot; {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}