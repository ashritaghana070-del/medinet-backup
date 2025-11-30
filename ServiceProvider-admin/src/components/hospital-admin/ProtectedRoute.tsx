import { Navigate, useLocation } from 'react-router-dom';
import { useServiceAuth } from '../../pages/ServiceAuthProvider';
import { useEffect, useState } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { provider, isLoading } = useServiceAuth();
  const location = useLocation();
  const [showTimeout, setShowTimeout] = useState(false);

  useEffect(() => {
    // Show timeout message after 10 seconds
    const timer = setTimeout(() => {
      if (isLoading) {
        setShowTimeout(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isLoading]);

  console.log('🔐 ProtectedRoute - Status:', {
    isLoading,
    hasProvider: !!provider,
    path: location.pathname
  });

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-400 border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-xl mb-2">Authenticating...</p>
          <p className="text-slate-400 mb-4">Checking your hospital credentials</p>
          
          {showTimeout && (
            <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-500 rounded-lg max-w-md mx-auto">
              <p className="text-yellow-300 font-medium">Taking longer than expected?</p>
              <p className="text-yellow-200 text-sm mt-1">
                There might be an issue with your authentication. 
                <br />
                <button 
                  onClick={() => window.location.href = '/auth-debug'}
                  className="underline mt-2"
                >
                  Check authentication status
                </button>
              </p>
            </div>
          )}
          
          <div className="mt-6">
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = '/service-provider-login';
              }}
              className="text-red-400 hover:text-red-300 text-sm underline"
            >
              Clear storage and restart
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Redirect to login if no provider
  if (!provider) {
    console.log('🚫 ProtectedRoute - No provider, redirecting to login');
    return <Navigate to="/service-provider-login" state={{ from: location }} replace />;
  }

  console.log('✅ ProtectedRoute - Authentication successful!');
  return <>{children}</>;
};

export default ProtectedRoute;