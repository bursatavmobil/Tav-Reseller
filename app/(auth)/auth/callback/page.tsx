import { Suspense } from 'react';
import AuthCallback from './AuthCallback';
export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div>Loading authentication...</div>}>
      <AuthCallback />
    </Suspense>
  );
}