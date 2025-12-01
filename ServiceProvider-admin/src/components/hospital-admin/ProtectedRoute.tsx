
import { Navigate } from 'react-router-dom';
import { useServiceAuth } from '../../pages/ServiceAuthProvider';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { provider, isLoading } = useServiceAuth();

  console.log('ProtectedRoute - isLoading:', isLoading, 'provider:', provider);

  if (isLoading) {
    console.log('ProtectedRoute - showing loading spinner');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!provider) {
    console.log('ProtectedRoute - no provider, redirecting to login');
    return <Navigate to="/service-provider/login" replace />;
  }

  console.log('ProtectedRoute - provider found, rendering children');
  return <>{children}</>;
};

export default ProtectedRoute;
