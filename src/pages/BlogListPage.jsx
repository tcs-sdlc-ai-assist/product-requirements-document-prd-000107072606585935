import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPosts, getUserPosts, deletePost } from '../data/postStorage';
import {
  Card,
  Button,
  StatusBadge,
  EmptyState,
  LoadingSpinner,
  ConfirmDialog,
  Alert,
} from '../components/ui';

/**
 * BlogListPage — lists blog posts.
 * Admin sees ALL posts; regular users see only their own.
 */
export default function BlogListPage() {
  const { user, isAdmin } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    try {
      const allPosts = isAdmin ? getPosts() : getUserPosts(user?.username);
      setPosts(allPosts);
    } catch (err) {
      setError(err.message || 'Failed to load posts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, user]);

  const handleDelete = () => {
    if (!deleteTarget) return;
    setDeleteError(null);
    const result = deletePost(deleteTarget.id, user?.username);
    if (!result.success) {
      setDeleteError(result.error);
      return;
    }
    setDeleteTarget(null);
    fetchPosts();
  };

  const canEdit = (post) =>
    isAdmin || post.author?.toLowerCase() === user?.username?.toLowerCase();

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const excerpt = (text, max = 150) => {
    if (!text) return '';
    return text.length > max ? text.slice(0, max) + '…' : text;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Alert variant="error" message={error} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">
            Blog Posts
          </h1>
          <p className="text-sm text-foreground-muted mt-1">
            {isAdmin
              ? 'Manage all blog posts'
              : 'Manage your blog posts'}
          </p>
        </div>
        <Link to="/posts/new">
          <Button variant="primary" size="md">
            Create New Post
          </Button>
        </Link>
      </div>

      {/* Delete error */}
      {deleteError && (
        <Alert
          variant="error"
          message={deleteError}
          onDismiss={() => setDeleteError(null)}
        />
      )}

      {/* Post list */}
      {posts.length === 0 ? (
        <Card>
          <EmptyState
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            }
            title="No posts yet"
            description="Get started by creating your first blog post."
            actionLabel="Create New Post"
            onAction={() => window.location.href = '/posts/new'}
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Card key={post.id}>
              <div className="space-y-3">
                {/* Title row */}
                <div className="flex items-start justify-between gap-4">
                  <Link
                    to={`/posts/${post.id}`}
                    className="text-lg font-semibold text-foreground hover:text-primary-600 transition-colors duration-fast"
                  >
                    {post.title}
                  </Link>
                  <StatusBadge variant="neutral">Published</StatusBadge>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 text-sm text-foreground-muted">
                  <span>{post.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatDate(post.createdAt)}</span>
                </div>

                {/* Excerpt */}
                <p className="text-sm text-foreground-muted leading-relaxed">
                  {excerpt(post.content)}
                </p>

                {/* Actions */}
                {canEdit(post) && (
                  <div className="flex items-center gap-2 pt-1">
                    <Link to={`/posts/${post.id}/edit`}>
                      <Button variant="secondary" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleteTarget(post)}
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete Post"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
