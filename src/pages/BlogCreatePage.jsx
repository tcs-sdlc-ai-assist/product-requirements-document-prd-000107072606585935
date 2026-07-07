import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createPost } from '../data/postStorage';
import { Card, FormField, Button, Alert } from '../components/ui';

/**
 * BlogCreatePage — form to create a new blog post.
 */
export default function BlogCreatePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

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
      const result = createPost({
        title: title.trim(),
        content: content.trim(),
        author: user?.username,
      });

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

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">
          Create New Post
        </h1>
        <p className="text-sm text-foreground-muted mt-1">
          Write and publish a new blog post.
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
              Publish Post
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
