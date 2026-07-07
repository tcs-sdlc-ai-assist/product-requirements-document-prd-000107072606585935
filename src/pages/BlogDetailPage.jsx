import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPosts, deletePost } from '../data/postStorage';
import {
  Card,
  Button,
  StatusBadge,
  ConfirmDialog,
  LoadingSpinner,
} from '../components/ui';

/**
 * BlogDetailPage — displays a single blog post in full.
 * Shows title, author, date, and full content.
 * Edit/Delete buttons if authorized (own post or admin).
 */
export default function BlogDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    try {
      const posts = getPosts();
      const found = posts.find((p) => p.id === postId);

      if (!found) {
        setError('Post not found.');
        return;
      }

      setPost(found);
    } catch (err) {
      setError(err.message || 'Failed to load post.');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  const handleDelete = () => {
    if (!post) return;
    setDeleteError(null);
    const result = deletePost(post.id, user?.username);
    if (!result.success) {
      setDeleteError(result.error);
      return;
    }
    setShowDelete(false);
    navigate('/posts');
  };

  const canEdit =
    post &&
    (isAdmin ||
      post.author?.toLowerCase() === user?.username?.toLowerCase());

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-4">
        <p className="text-foreground-muted">{error}</p>
        <Link
          to="/posts"
          className="inline-flex text-sm text-primary-600 hover:text-primary-700 transition-colors duration-fast"
        >
          ← Back to Posts
        </Link>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      {/* Back link */}
      <Link
        to="/posts"
        className="inline-flex items-center gap-1 text-sm text-foreground-muted hover:text-foreground transition-colors duration-fast"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Posts
      </Link>

      {/* Delete error */}
      {deleteError && (
        <div className="text-sm text-error-foreground">{deleteError}</div>
      )}

      {/* Post content */}
      <Card>
        <article className="space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-semibold text-foreground leading-tight">
                {post.title}
              </h1>
              <StatusBadge variant="neutral">Published</StatusBadge>
            </div>

            <div className="flex items-center gap-3 text-sm text-foreground-muted">
              <span>{post.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.createdAt}>
                {formatDate(post.createdAt)}
              </time>
              {post.updatedAt && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Updated {formatDate(post.updatedAt)}</span>
                </>
              )}
            </div>
          </div>

          {/* Divider */}
          <hr className="border-border" />

          {/* Content */}
          <div className="prose prose-sm max-w-none text-foreground leading-relaxed whitespace-pre-wrap">
            {post.content}
          </div>
        </article>
      </Card>

      {/* Actions */}
      {canEdit && (
        <div className="flex items-center gap-3">
          <Link to={`/posts/${post.id}/edit`}>
            <Button variant="secondary" size="md">
              Edit Post
            </Button>
          </Link>
          <Button
            variant="danger"
            size="md"
            onClick={() => setShowDelete(true)}
          >
            Delete Post
          </Button>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        title="Delete Post"
        message={`Are you sure you want to delete "${post.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}
