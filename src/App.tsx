import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import SEO from '@/components/SEO';
import HomePage          from '@/Pages/HomePage';
const AboutPage          = lazy(() => import('@/Pages/AboutPage'));
const AILabPage          = lazy(() => import('@/Pages/AILabPage'));
const SkillsPage         = lazy(() => import('@/Pages/SkillsPage'));
const CertificationsPage = lazy(() => import('@/Pages/CertificationsPage'));
const ProjectsPage       = lazy(() => import('@/Pages/ProjectsPage'));
const ExperiencePage     = lazy(() => import('@/Pages/ExperiencePage'));
const ContactPage        = lazy(() => import('@/Pages/ContactPage'));

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-obsidian-950 px-6 text-center">
      <SEO
        title="Page Not Found | Soham Soni"
        description="The requested portfolio page could not be found."
        path="/404"
        noIndex
      />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ice-400">404</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Page not found</h1>
        <a href="/" className="mt-6 inline-flex rounded-lg bg-ice-400 px-5 py-3 text-sm font-semibold text-obsidian-950">
          Return home
        </a>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/"               element={<HomePage />} />
        <Route path="/about"          element={<AboutPage />} />
        <Route path="/ai-lab"         element={<AILabPage />} />
        <Route path="/skills"         element={<SkillsPage />} />
        <Route path="/certifications" element={<CertificationsPage />} />
        <Route path="/projects"       element={<ProjectsPage />} />
        <Route path="/experience"     element={<ExperiencePage />} />
        <Route path="/contact"        element={<ContactPage />} />
        <Route path="*"               element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}