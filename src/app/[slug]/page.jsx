import { Suspense } from 'react';
import LocationPage from '../../views/LocationPage';

export default function DynamicLocationPage() {
  return (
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
  );
}
