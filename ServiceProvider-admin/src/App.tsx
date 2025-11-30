import React, { ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Simple components to test without complex imports
const SimpleLogin = () => (
  <div style={{ 
    minHeight: '100vh', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    fontFamily: 'Arial, sans-serif'
  }}>
    <div style={{
      background: 'white',
      padding: '40px',
      borderRadius: '10px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      width: '400px'
    }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
        🏥 MediNet Login
      </h1>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: '#666' }}>
        Service Provider Portal
      </p>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Email
        </label>
        <input 
          type="email" 
          placeholder="admin@hospital.com"
          style={{
            width: '100%',

            
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px'
          }}
        />
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Password
        </label>
        <input 
          type="password" 
          placeholder="Enter password"
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px'
          }}
        />
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Security Token
        </label>
        <input 
          type="text" 
          placeholder="Enter unique token"
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '5px',
            fontSize: '16px'
          }}
        />
      </div>
      
      <button 
        onClick={() => {
          // Simple test login
          const testData = {
            id: 'test-' + Date.now(),
            organizationName: 'Test Hospital',
            email: 'test@hospital.com'
          };
          localStorage.setItem('service_provider', JSON.stringify(testData));
          localStorage.setItem('authToken', 'test-token');
          localStorage.setItem('loginTime', Date.now().toString());
          window.location.href = '/service-provider-dashboard';
        }}
        style={{
          width: '100%',
          background: '#4f46e5',
          color: 'white',
          padding: '12px',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer'
        }}
      >
        Sign In
      </button>
      
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <a 
          href="/service-provider-signup" 
          style={{ color: '#4f46e5', textDecoration: 'none' }}
        >
          Don't have an account? Sign up
        </a>
      </div>
    </div>
  </div>
);

const SimpleDashboard = () => (
  <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
    <h1>🏥 Hospital Dashboard</h1>
    <p>Welcome to MediNet Hospital Management System</p>
    
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '20px', 
      marginTop: '30px' 
    }}>
      <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
        <h3>Appointments</h3>
        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#4f46e5' }}>0</p>
      </div>
      
      <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
        <h3>Patients</h3>
        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#10b981' }}>0</p>
      </div>
      
      <div style={{ background: '#f3f4f6', padding: '20px', borderRadius: '8px' }}>
        <h3>Revenue</h3>
        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>$0</p>
      </div>
    </div>
    
    <div style={{ marginTop: '30px' }}>
      <button 
        onClick={() => {
          localStorage.clear();
          window.location.href = '/service-provider-login';
        }}
        style={{
          background: '#ef4444',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Logout
      </button>
    </div>
  </div>
);

const SimpleSignup = () => (
  <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
    <h1>🏥 Hospital Registration</h1>
    <p>Register your healthcare organization</p>
    <div style={{ marginTop: '20px' }}>
      <a href="/service-provider-login" style={{ color: '#4f46e5' }}>
        ← Back to Login
      </a>
    </div>
  </div>
);

const SimpleNotFound = () => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center'
  }}>
    <div>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>404</h1>
      <p style={{ fontSize: '18px', marginBottom: '20px' }}>Page not found</p>
      <a href="/" style={{ color: '#4f46e5', textDecoration: 'none' }}>
        Go back home
      </a>
    </div>
  </div>
);

// Simple Auth Provider
const SimpleAuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return <>{children}</>;
};

// Simple Protected Route
const SimpleProtectedRoute: React.FC<{ children: ReactNode }> = ({ children }) => {
  const hasAuth = localStorage.getItem('service_provider') !== null;
  
  if (!hasAuth) {
    return <Navigate to="/service-provider-login" replace />;
  }
  
  return <>{children}</>;
};

type AppRoute = {
  path: string;
  element: ReactNode;
  protected?: boolean;
};

const appRoutes: AppRoute[] = [
  // Public routes
  { path: "/service-provider-login", element: <SimpleLogin /> },
  { path: "/service-provider-signup", element: <SimpleSignup /> },
  
  // Protected routes
  { 
    path: "/service-provider-dashboard", 
    element: <SimpleDashboard />, 
    protected: true 
  },
  { 
    path: "/service-provider/:id/appointments", 
    element: <SimpleDashboard />, 
    protected: true 
  },
  
  // Catch-all route
  { path: "*", element: <SimpleNotFound /> },
];

// Main App Component
const App = () => {
  console.log("🚀 App component rendering");
  
  return (
    <SimpleAuthProvider>
      <Router>
        <Routes>
          {/* Default redirect */}
          <Route path="/" element={
            <Navigate 
              to={localStorage.getItem('service_provider') ? "/service-provider-dashboard" : "/service-provider-login"} 
              replace 
            />
          } />

          {/* Dynamic routes */}
          {appRoutes.map(({ path, element, protected: isProtected }) => (
            <Route
              key={path}
              path={path}
              element={
                isProtected ? (
                  <SimpleProtectedRoute>
                    {element}
                  </SimpleProtectedRoute>
                ) : (
                  element
                )
              }
            />
          ))}
        </Routes>
      </Router>
    </SimpleAuthProvider>
  );
};

export default App;