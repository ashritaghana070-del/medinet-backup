import React, { useEffect, useState } from 'react';
import { useServiceAuth } from '../../../pages/ServiceAuthProvider';

const AuthDebugPage: React.FC = () => {
  const { provider, isLoading, logout } = useServiceAuth();
  const [localStorageData, setLocalStorageData] = useState<any>({});

  useEffect(() => {
    // Get all localStorage data
    const data = {
      service_provider: localStorage.getItem('service_provider'),
      authToken: localStorage.getItem('authToken'),
      loginTime: localStorage.getItem('loginTime'),
    };
    setLocalStorageData(data);
  }, []);

  const clearAndRestart = () => {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/service-provider-login';
  };

  const forceLogin = () => {
    // Simulate a successful login for testing
    const testProvider = {
      id: 'test-id-123',
      organizationName: 'Test Hospital',
      organizationType: 'hospital',
      workRole: 'Administrator',
      email: 'test@hospital.com',
      phone: '1234567890',
      address: 'Test Address',
      city: 'Test City',
      state: 'Test State',
      country: 'Test Country',
      createdAt: new Date().toISOString(),
      token: 'test-token-123',
    };
    
    localStorage.setItem('service_provider', JSON.stringify(testProvider));
    localStorage.setItem('authToken', 'test-token-123');
    localStorage.setItem('loginTime', Date.now().toString());
    
    window.location.href = '/service-provider-dashboard';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">🔧 Authentication Debug</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Authentication State */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">🔐 Authentication State</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Loading State:</span>
              <span className={isLoading ? "text-yellow-400" : "text-green-400"}>
                {isLoading ? "⏳ LOADING..." : "✅ READY"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Provider:</span>
              <span className={provider ? "text-green-400" : "text-red-400"}>
                {provider ? "✅ PRESENT" : "❌ NULL"}
              </span>
            </div>
            {provider && (
              <div className="mt-4 p-4 bg-gray-700 rounded">
                <h3 className="font-semibold mb-2">Provider Details:</h3>
                <p><strong>ID:</strong> {provider.id}</p>
                <p><strong>Organization:</strong> {provider.organizationName}</p>
                <p><strong>Email:</strong> {provider.email}</p>
                <p><strong>Type:</strong> {provider.organizationType}</p>
              </div>
            )}
          </div>
        </div>

        {/* LocalStorage Data */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">📦 LocalStorage Data</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>service_provider:</span>
              <span className={localStorageData.service_provider ? "text-green-400" : "text-red-400"}>
                {localStorageData.service_provider ? "✅ PRESENT" : "❌ MISSING"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>authToken:</span>
              <span className={localStorageData.authToken ? "text-green-400" : "text-red-400"}>
                {localStorageData.authToken ? "✅ PRESENT" : "❌ MISSING"}
              </span>
            </div>
            <div className="flex justify-between">
              <span>loginTime:</span>
              <span className={localStorageData.loginTime ? "text-green-400" : "text-red-400"}>
                {localStorageData.loginTime ? "✅ PRESENT" : "❌ MISSING"}
              </span>
            </div>
            
            {localStorageData.service_provider && (
              <div className="mt-4 p-4 bg-gray-700 rounded">
                <h3 className="font-semibold mb-2">Stored Provider:</h3>
                <pre className="text-xs overflow-auto">
                  {JSON.stringify(JSON.parse(localStorageData.service_provider), null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">🛠️ Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button
            onClick={clearAndRestart}
            className="bg-red-600 hover:bg-red-700 px-4 py-3 rounded-lg font-medium transition-colors"
          >
            🗑️ Clear All & Restart
          </button>
          <button
            onClick={forceLogin}
            className="bg-green-600 hover:bg-green-700 px-4 py-3 rounded-lg font-medium transition-colors"
          >
            🔓 Force Test Login
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg font-medium transition-colors"
          >
            🔄 Reload Page
          </button>
          <button
            onClick={() => window.location.href = '/service-provider-login'}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-lg font-medium transition-colors"
          >
            🚀 Go to Login
          </button>
        </div>
      </div>

      {/* Debug Info */}
      <div className="mt-6 bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">🐛 Debug Information</h2>
        <div className="space-y-2 text-sm">
          <p><strong>Current URL:</strong> {window.location.href}</p>
          <p><strong>User Agent:</strong> {navigator.userAgent}</p>
          <p><strong>LocalStorage Support:</strong> {typeof Storage !== "undefined" ? "✅ Yes" : "❌ No"}</p>
        </div>
      </div>
    </div>
  );
};

export default AuthDebugPage;