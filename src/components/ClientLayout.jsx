'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import Icon from './Icon';
import MobileAppSchema from './MobileAppSchema';

function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.AOS) {
      window.AOS.init({ once: true, duration: 1000 });
      window.AOS.refreshHard();
    }
  }, [pathname]);

  return null;
}

export default function ClientLayout({ children }) {
  return (
    <>
      <MobileAppSchema />
      <ScrollToTop />
      <Navbar />
      {children}
      <Footer />

      {/* Scroll to top button */}
      <a
        className="scroll scroll-to-top"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        aria-label="Scroll to top"
      >
        <Icon name="chevron-up" size={20} />
      </a>
    </>
  );
}
