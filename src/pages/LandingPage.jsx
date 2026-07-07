import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const features = [
  {
    title: 'Role-Based Access',
    description:
      'Assign admin or user roles to control who can create, edit, and publish content across the platform.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Content Management',
    description:
      'Full CRUD operations for blog posts — create, read, update, and delete content with an intuitive editor.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
  {
    title: 'Secure & Local',
    description:
      'Your data stays in your browser. No external servers, no tracking — just a fast, private blogging experience.',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

/**
 * LandingPage — public entry route ("/") for the Role-Based Blog Platform.
 * Hero section with CTAs, feature cards, and a footer note.
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Hero ── */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tight max-w-3xl">
          Role-Based Blog Platform
        </h1>

        <p className="mt-6 text-lg md:text-xl text-foreground-muted max-w-2xl leading-relaxed">
          Create, manage, and share content with role-based access control.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to="/register">
            <Button variant="primary" size="lg">
              Get Started
            </Button>
          </Link>

          <Link to="/login">
            <Button variant="ghost" size="lg">
              Login
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-surface border border-border rounded-lg p-8 flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-md bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-400 mb-5">
                {feature.icon}
              </div>

              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>

              <p className="text-sm text-foreground-muted leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer note ── */}
      <footer className="text-center pb-12 px-4">
        <p className="text-xs text-foreground-muted">
          Built with React + Vite + Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
