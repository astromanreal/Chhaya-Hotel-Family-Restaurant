import { useEffect, useState } from 'react';
import { BUSINESS, PageRoute } from './data/restaurantData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['/', '/menu', '/gallery', '/about', '/contact'];

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': `${BUSINESS.name} – Chirki, Jharkhand`,
  '/menu': `Menu – ${BUSINESS.name}`,
  '/gallery': `Owner & Gallery – ${BUSINESS.name}`,
  '/about': `About & Reviews – ${BUSINESS.name}`,
  '/contact': `Contact & Location – ${BUSINESS.name}`,
};

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(path as PageRoute) ? (path as PageRoute) : '/';
}

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('chhaya-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // ignore storage access issues
  }
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('chhaya-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    if (nextRoute !== route) {
      window.history.pushState({}, '', nextRoute);
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route) {
      case '/menu':
        return <MenuPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] transition-colors">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main key={route} className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
