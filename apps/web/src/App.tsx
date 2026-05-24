import '@/styles/theme.css';
import '@/styles/brand.css';
import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';

const Home = lazy(() => import('@/pages/Home'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function BuildingFallback() {
  return (
    <div
      style={{ background: 'var(--paper)', color: 'var(--ink)' }}
      className="min-h-screen flex items-center justify-center"
    >
      <div className="flex items-center gap-3 font-light tracking-widest text-xs uppercase" style={{ color: 'var(--ink-faint)', letterSpacing: '0.2em' }}>
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ background: 'var(--primary-blue)' }}
        />
        Building Meridian IT
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Suspense fallback={<BuildingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Toaster richColors position="top-right" />
    </>
  );
}
