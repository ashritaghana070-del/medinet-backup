import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

export interface ServiceProvider {
  id: string;
  organizationName: string;
  organizationType: string;
  workRole: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  createdAt: string;
  token: string;
  hospital?: {
    service_types?: string[];
    staff_members?: string[];
  };
}

export interface ServiceAuthContextType {
  provider: ServiceProvider | null;
  login: (email: string, password: string, uniqueToken: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

export const ServiceAuthContext = createContext<ServiceAuthContextType | null>(null);

export const ServiceAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [provider, setProvider] = useState<ServiceProvider | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  console.log('🔧 ServiceAuthProvider - Initializing with API_URL:', API_URL);

  const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        console.log('🔐 Axios Interceptor - Adding token to request');
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        console.log('⚠️ Axios Interceptor - No token found');
      }
      return config;
    },
    (error) => {
      console.error('❌ Axios Interceptor - Request error:', error);
      return Promise.reject(error);
    }
  );

  // 🔍 Check for existing session on component mount
  useEffect(() => {
    const checkExistingSession = async () => {
      try {
        console.log('🔄 ServiceAuthProvider - Checking existing session...');
        
        const storedProvider = localStorage.getItem('service_provider');
        const token = localStorage.getItem('authToken');
        const loginTime = localStorage.getItem('loginTime');

        console.log('📦 Stored Data Check:', {
          hasStoredProvider: !!storedProvider,
          hasToken: !!token,
          hasLoginTime: !!loginTime,
          storedProvider: storedProvider ? 'Present' : 'Missing',
          token: token ? 'Present' : 'Missing',
          loginTime: loginTime || 'Missing'
        });

        if (!storedProvider || !token || !loginTime) {
          console.log('❌ No valid session data found in localStorage');
          setIsLoading(false);
          return;
        }

        // Check if token is expired (1 hour)
        const currentTime = Date.now();
        const storedLoginTime = parseInt(loginTime, 10);
        const oneHour = 60 * 60 * 1000;

        console.log('🕒 Token Expiry Check:', {
          currentTime,
          storedLoginTime,
          timeDifference: currentTime - storedLoginTime,
          isExpired: (currentTime - storedLoginTime) >= oneHour
        });

        if (currentTime - storedLoginTime >= oneHour) {
          console.log('❌ Token expired, clearing storage');
          logout();
          setIsLoading(false);
          return;
        }

        // Parse stored provider data
        let providerData: ServiceProvider;
        try {
          providerData = JSON.parse(storedProvider);
          console.log('✅ Successfully parsed stored provider data:', {
            id: providerData.id,
            organizationName: providerData.organizationName,
            email: providerData.email
          });
        } catch (parseError) {
          console.error('❌ Error parsing stored provider:', parseError);
          logout();
          setIsLoading(false);
          return;
        }

        // Verify token is still valid with backend
        try {
          console.log('🔐 Verifying token with backend...');
          const profileResponse = await axiosInstance.get('/api/admin/profile');
          
          if (profileResponse.status === 200 && profileResponse.data.success) {
            console.log('✅ Token verified successfully');
            setProvider(providerData);
          } else {
            console.log('❌ Token verification failed:', profileResponse.data);
            logout();
          }
        } catch (profileError) {
          console.error('❌ Error verifying token with backend:', profileError);
          // Even if profile fetch fails, we can still use stored data
          console.log('⚠️ Using stored provider data despite profile fetch error');
          setProvider(providerData);
        }

      } catch (error) {
        console.error('❌ Error checking existing session:', error);
        logout();
      } finally {
        setIsLoading(false);
        console.log('🏁 ServiceAuthProvider - Initial loading complete');
      }
    };

    checkExistingSession();
  }, []);

  // 🔐 Login function
  const login = async (email: string, password: string, uniqueToken: string): Promise<{ success: boolean; error?: string }> => {
    console.log('🚀 ServiceAuthProvider - Login attempt:', { email, uniqueToken });
    setIsLoading(true);
    
    try {
      console.log('📡 Sending login request to:', `${API_URL}/api/admin/login`);
      
      const response = await axiosInstance.post('/api/admin/login', { 
        email, 
        password, 
        uniqueToken 
      });
      
      console.log('📨 Login response received:', {
        status: response.status,
        success: response.data.success,
        hasToken: !!response.data.token,
        hasData: !!response.data.data
      });

      const result = response.data;

      if (response.status === 200 && result.success) {
        const token = result.token || result.data?.token;
        if (!token) {
          console.error('❌ No token in login response');
          throw new Error('Token missing in response');
        }

        console.log('✅ Login successful, storing tokens...');

        // Store authentication data
        localStorage.setItem('authToken', token);
        localStorage.setItem('loginTime', Date.now().toString());

        let profileData = result.provider || result.data?.provider || result.data;

        // If profile data is not complete, fetch it separately
        if (!profileData || !profileData._id) {
          console.log('🔄 Fetching complete profile data...');
          try {
            const profileResponse = await axiosInstance.get('/api/admin/profile');
            if (profileResponse.status === 200 && profileResponse.data.success) {
              profileData = profileResponse.data.data;
              console.log('✅ Profile data fetched successfully');
            } else {
              console.error('❌ Failed to fetch profile:', profileResponse.data);
              throw new Error(profileResponse.data.message || 'Failed to fetch profile');
            }
          } catch (profileError) {
            console.error('❌ Error fetching profile:', profileError);
            throw new Error('Failed to fetch user profile');
          }
        }

        console.log('👤 Profile data:', {
          id: profileData._id,
          organizationName: profileData.organizationName,
          email: profileData.email
        });

        // Create provider object
        const providerData: ServiceProvider = {
          id: profileData._id,
          organizationName: profileData.organizationName,
          organizationType: profileData.organizationType,
          workRole: profileData.workRole,
          email: profileData.email,
          phone: profileData.phone,
          address: profileData.address,
          city: profileData.city,
          state: profileData.state,
          country: profileData.country,
          createdAt: profileData.createdAt,
          token,
          hospital: {
            service_types: profileData.service_types || [
              "Post-Surgery Nursing",
              "Blood Test",
              "Diabetes Management",
              "Wound Care",
              "Physical Therapy",
              "Medication Administration",
              "Respiratory Therapy",
              "Elderly Care",
            ],
            staff_members: profileData.staff_members || [
              "Dr. Sarah Johnson",
              "Dr. Michael Chen",
              "Dr. Emily Rodriguez",
              "Nurse Jennifer Smith",
              "Nurse David Wilson",
            ]
          }
        };

        console.log('💾 Storing provider data in localStorage and state...');
        setProvider(providerData);
        localStorage.setItem('service_provider', JSON.stringify(providerData));

        console.log('🎉 Login process completed successfully!');
        return { success: true };
      } else {
        console.log('❌ Login failed - API response indicates failure:', result.message);
        return { 
          success: false, 
          error: result.message || 'Invalid credentials' 
        };
      }
    } catch (error: any) {
      console.error('❌ Login error:', error);
      
      let errorMessage = 'An unexpected error occurred';
      
      if (axios.isAxiosError(error)) {
        console.log('📡 Axios error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data
        });

        if (error.code === 'ERR_NETWORK') {
          errorMessage = 'Unable to connect to the server. Please check your internet connection.';
        } else if (error.response) {
          errorMessage = error.response.data?.message || `Server error: ${error.response.status}`;
        } else if (error.request) {
          errorMessage = 'No response received from server. Please try again.';
        }
      } else {
        errorMessage = error.message || 'Login failed. Please try again.';
      }

      console.log('🚨 Final error message to user:', errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
      console.log('🏁 Login process finished');
    }
  };

  // 🚪 Logout function
  const logout = () => {
    console.log('👋 ServiceAuthProvider - Logging out...');
    
    // Clear state
    setProvider(null);
    
    // Clear localStorage
    localStorage.removeItem('service_provider');
    localStorage.removeItem('authToken');
    localStorage.removeItem('loginTime');
    
    console.log('✅ Logout completed - all data cleared');
    
    // Redirect to login page
    window.location.href = '/service-provider-login';
  };

  // 📊 Debug function to check current state
  const debugAuthState = () => {
    console.log('🔍 Auth State Debug:', {
      isLoading,
      provider: provider ? {
        id: provider.id,
        organizationName: provider.organizationName,
        email: provider.email
      } : 'No provider',
      localStorage: {
        service_provider: localStorage.getItem('service_provider') ? 'Present' : 'Missing',
        authToken: localStorage.getItem('authToken') ? 'Present' : 'Missing',
        loginTime: localStorage.getItem('loginTime') || 'Missing'
      }
    });
  };

  // Call debug on mount for troubleshooting
  useEffect(() => {
    debugAuthState();
  }, [provider, isLoading]);

  const contextValue: ServiceAuthContextType = {
    provider,
    login,
    logout,
    isLoading,
  };

  console.log('✅ ServiceAuthProvider - Rendering with context:', {
    isLoading,
    hasProvider: !!provider,
    provider: provider ? provider.organizationName : 'None'
  });

  return (
    <ServiceAuthContext.Provider value={contextValue}>
      {children}
    </ServiceAuthContext.Provider>
  );
};

export const useServiceAuth = () => {
  const context = useContext(ServiceAuthContext);
  
  if (!context) {
    console.error('❌ useServiceAuth must be used within a ServiceAuthProvider');
    throw new Error('useServiceAuth must be used within a ServiceAuthProvider');
  }

  console.log('🎯 useServiceAuth - Context accessed:', {
    isLoading: context.isLoading,
    hasProvider: !!context.provider
  });

  return context;
};

// 🛠️ Utility function to check auth status
export const checkAuthStatus = () => {
  const token = localStorage.getItem('authToken');
  const provider = localStorage.getItem('service_provider');
  const loginTime = localStorage.getItem('loginTime');

  const isAuthenticated = !!(token && provider && loginTime);
  
  console.log('🔐 Auth Status Check:', {
    isAuthenticated,
    token: token ? 'Present' : 'Missing',
    provider: provider ? 'Present' : 'Missing',
    loginTime: loginTime || 'Missing'
  });

  return isAuthenticated;
};

// 🗑️ Utility function to clear all auth data
export const clearAllAuthData = () => {
  console.log('🧹 Clearing all authentication data...');
  localStorage.removeItem('service_provider');
  localStorage.removeItem('authToken');
  localStorage.removeItem('loginTime');
  sessionStorage.clear();
  console.log('✅ All auth data cleared');
};