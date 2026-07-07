import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPosts, updatePost } from '../data/postStorage';
import { Card, FormField, Button, Alert, LoadingSpinner } from '../components/ui';

/**
 * BlogEditPage — form to edit an existing blog post.
 * Loads post by ID from URL params. Redirects if not found or not authorized.
 */
export default function BlogEditPage() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const { user, isAdmin } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setLoadError(null);

    try {
      const posts = getPosts();
      const post = posts.find((p) => p.id === postId);

      if (!post) {
        setLoadError('Post not found.');
        return;
      }

      const isAuthor =
        post.author?.toLowerCase() === user?.username?.toLowerCase();

      if (!isAdmin && !isAuthor) {
        setLoadError('You do not have permission to edit this post.');
        return;
      }

      setTitle(post.title || '');
      setContent(post.content || '');
    } catch (err) {
      setLoadError(err.message || 'Failed to load post.');
    } finally {
      setLoading(false);
    }
  }, [postId, user, isAdmin]);

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = 'Title is required.';
    if (!content.trim()) next.content = 'Content is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = updatePost(
        postId,
        { title: title.trim(), content: content.trim() },
        user?.username,
      );

      if (!result.success) {
        setSubmitError(result.error);
        return;
      }

      navigate('/posts');
    } catch (err) {
      setSubmitError(err.message || 'An unexpected error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
        <Alert
          variant="error"
          message={loadError}
        />
        <Button
          variant="secondary"
          size="md"
          onClick={() => navigate('/posts')}
        >
          Back to Posts
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">
          Edit Post
        </h1>
        <p className="text-sm text-foreground-muted mt-1">
          Update your blog post.
        </p>
      </div>

      {/* Submit error */}
      {submitError && (
        <Alert
          variant="error"
          message={submitError}
          onDismiss={() => setSubmitError(null)}
        />
      )}

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <FormField
            label="Title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
            required
            placeholder="Enter post title"
          />

          <FormField
            label="Content"
            name="content"
            type="textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            error={errors.content}
            required
            placeholder="Write your post content…"
          />

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              variant="secondary"
              size="md"
              type="button"
              onClick={() => navigate('/posts')}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              loading={submitting}
              disabled={submitting}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
