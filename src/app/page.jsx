'use client';

import dynamic from 'next/dynamic';
import Head from 'next/head';

// Disable SSR for Home component to avoid Framer Motion useScroll hydration issues
const Home = dynamic(() => import('../views/Home'), {
  ssr: false,
  loading: () => (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#1a1a2e'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          border: '3px solid #ffc20e', 
          borderTopColor: 'transparent',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 1rem'
        }} />
        <p style={{ color: '#fff', fontSize: '1.1rem' }}>Loading...</p>
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  )
});

export default function HomePage() {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://www.gkcabs.com/" />
      </Head>
      <Home />
    </>
  );
}
