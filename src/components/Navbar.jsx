import { useState, useEffect, useRef } from 'react';

const NAV_ITEMS = [
  { id: 'home',    label: 'Home',     href: '#home' },
  { id: 'about',   label: 'About',    href: '#about' },
  { id: 'project', label: 'Projects', href: '#project' },
  { id: 'contact', label: 'Contact',  href: '#contact' },
];

const Navbar = () => {
  const [activeTab, setActiveTab] = useState('home');
  const scrollingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateActiveTab = () => {
      rafId = null;
      if (scrollingRef.current) return;

      const sectionIds = ['contact', 'project', 'about', 'home'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 260) {
          setActiveTab((prev) => (prev === id ? prev : id));
          break;
        }
      }
    };

    const onScroll = () => {
      if (scrollingRef.current || rafId !== null) return;
      rafId = requestAnimationFrame(updateActiveTab);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveTab(item.id);

    scrollingRef.current = true;
    clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      scrollingRef.current = false;
    }, 1000);

    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm">
      <div className="container flex items-center justify-between gap-4 py-4 md:py-5">
        <a href="#home" onClick={(e) => handleNavClick(e, NAV_ITEMS[0])} className="wordmark no-underline shrink-0">
          <span>Aadarsh</span>
          <span className="font-normal text-muted">Jha</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-3.5 sm:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`text-xs sm:text-sm font-medium no-underline pb-1 transition-colors border-b-2 whitespace-nowrap ${
                  isActive
                    ? 'text-ink border-mark'
                    : 'text-muted border-transparent hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
