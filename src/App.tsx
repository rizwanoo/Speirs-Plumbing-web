import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar, type PageRoute} from './components/Navbar';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {RemodelingPage} from './pages/RemodelingPage';
import {ServicesPage} from './pages/ServicesPage';

const PAGE_META: Record<PageRoute, {title: string; description: string}> = {
  '/': {
    title: 'Robert W. Speirs Plumbing, Inc. | Kaysville, UT Plumbing Since 1961',
    description:
      'Family-owned residential and commercial plumbing in Kaysville and Northern Utah since 1961. Repairs, remodels, new construction & 24/7 emergency service. Call 801-546-0522.',
  },
  '/services': {
    title: 'Residential & Commercial Plumbing | Robert W. Speirs Plumbing, Inc.',
    description:
      'Licensed residential and commercial plumbing services in Northern Utah: water heaters, radiant snowmelt, drain jetting, RPZ backflow, and 24/7 emergency repairs.',
  },
  '/remodeling': {
    title: 'Plumbing Remodels & New Construction | Robert W. Speirs Plumbing, Inc.',
    description:
      'Custom bathroom and kitchen plumbing remodels plus full-scope new construction plumbing rough-in and finish across Kaysville and Northern Utah.',
  },
  '/contact': {
    title: 'Our Work, About & Contact | Robert W. Speirs Plumbing, Inc.',
    description:
      'View authentic Speirs Plumbing projects across Northern Utah, learn about our Kaysville headquarters founded in 1961, or request a quote at 801-546-0522.',
  },
};

function normalizePath(pathname: string): PageRoute {
  if (pathname === '/services') return '/services';
  if (pathname === '/remodeling') return '/remodeling';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }, 60);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#2D3C49]">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/services' && <ServicesPage onNavigate={handleNavigate} />}
        {route === '/remodeling' && <RemodelingPage onNavigate={handleNavigate} />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
