import { useState, useEffect, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import { TextRollLink } from './MotionPrimitives';
import { smoothScrollToHash } from '../utils/scroll';

interface NavbarProps {
  onNavigateHome?: (hash?: string) => void;
}

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string, closeMenu = false) => {
    e.preventDefault();
    if (closeMenu) {
      setMobileOpen(false);
    }

    if (onNavigateHome) {
      onNavigateHome(href);
      return;
    }

    smoothScrollToHash(href);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ opacity: 0.001, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 150, damping: 40, mass: 1, delay: 0 }}
      className="relative z-40 w-full bg-[#000000] text-[#FFFFFF] will-change-transform"
    >
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-5 sm:px-10 pt-7 md:pt-9 pb-3">
        <div className="flex items-center gap-6 lg:gap-20">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateHome) {
                onNavigateHome();
              } else {
                smoothScrollToHash('#home-hero');
              }
            }}
            className="text-[16px] font-semibold uppercase leading-[16px] text-[#FFFFFF] hover:text-[#B8FF34] transition-colors min-h-[44px] inline-flex items-center"
          >
            JORDAN RADINKA
          </a>
          <span className="hidden sm:inline-block text-[16px] font-semibold uppercase leading-[16px] text-[#FFFFFF]/70">
            INDONESIA, JAKARTA
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-12 xl:gap-[74px]" aria-label="Primary Navigation">
          <div className="flex items-center gap-8 xl:gap-12">
            {NAV_LINKS.map((link) => (
              <TextRollLink
                key={link.href}
                label={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              />
            ))}
          </div>

          <a
            href="/Jordan-UIUX-CV.pdf"
            download="Jordan-UIUX-CV.pdf"
            className="inline-flex items-center justify-center min-h-[40px] rounded-[3px] bg-[#FFFFFF] px-3 py-1.5 text-[16px] font-semibold uppercase leading-[20px] text-[#000000] hover:bg-[#D2FF98] transition-colors"
          >
            DOWNLOAD RESUME
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-[3px] border border-[#FFFFFF]/30 text-[#FFFFFF] text-xs font-mono uppercase tracking-wider"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-b border-[#FFFFFF]/15 bg-[#000000]"
          >
            <nav className="flex flex-col px-5 sm:px-10 py-6 gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className="flex items-center min-h-[48px] border-b border-[#FFFFFF]/15 text-xl font-bold uppercase text-[#FFFFFF] hover:text-[#B8FF34] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/Jordan-UIUX-CV.pdf"
                download="Jordan-UIUX-CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center min-h-[48px] rounded-[3px] bg-[#FFFFFF] text-[#000000] hover:bg-[#D2FF98] text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                DOWNLOAD RESUME
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
