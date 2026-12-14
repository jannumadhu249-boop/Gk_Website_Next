import { Suspense } from 'react';
import Head from 'next/head';
import LocationPage from '../../views/LocationPage';

export async function generateMetadata({ params }) {
  const slug = params?.slug;
  
  // Construct canonical URL based on slug
  const canonicalUrl = slug 
    ? `https://www.gkcabs.com/${slug}`
    : 'https://www.gkcabs.com/';

  return {
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default function DynamicLocationPage({ params }) {
  const slug = params?.slug;
  const canonicalUrl = slug 
    ? `https://www.gkcabs.com/${slug}`
    : 'https://www.gkcabs.com/';

  return (
    <>
      <Head>
        <link rel="canonical" href={canonicalUrl} />
      </Head>
      <Suspense
        fallback={
          <div
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: '300px' }}
          >
            <div className="spinner-border text-primary" role="status" />
          </div>
        }
      >
        <LocationPage />
      </Suspense>
    </>
  );
}
