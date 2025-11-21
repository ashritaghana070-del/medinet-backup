// import React, { createContext, useState, useEffect, useContext } from 'react';
// import axios, { AxiosError } from 'axios';

// // 🔹 Service Provider type
// export interface ServiceProvider {
//   id: string;
//   organizationName: string;
//   organizationType: string;
//   workRole: string;
//   email: string;
//   phone: string;
//   address: string;
//   city: string;
//   state: string;
//   country: string;
//   createdAt: string;
//   token: string;
// }

// // 🔹 Context type
// export interface ServiceAuthContextType {
//   provider: ServiceProvider | null;
//   login: (
//     email: string,
//     password: string,
//     uniqueToken: string
//   ) => Promise<{ success: boolean; error?: string }>;
//   logout: () => void;
//   isLoading: boolean;
// }

// // 🔹 Context
// export const ServiceAuthContext = createContext<ServiceAuthContextType | null>(null);

// // 🔹 Provider component
// export const ServiceAuthProvider: React.FC<{ children: React.ReactNode }> = ({
//   children,
// }) => {
//   const [provider, setProvider] = useState<ServiceProvider | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   const API_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:4000';

//   const axiosInstance = axios.create({
//     baseURL: API_URL,
//     headers: { 'Content-Type': 'application/json' },
//   });

//   // 🔹 Interceptor: attach token from localStorage
//   axiosInstance.interceptors.request.use(
//     (config) => {
//       const token = localStorage.getItem('authToken');
//       if (token) config.headers.Authorization = `Bearer ${token}`;
//       return config;
//     },
//     (error) => Promise.reject(error)
//   );

//   // 🔹 Restore session on mount
//   useEffect(() => {
//     const storedProvider = localStorage.getItem('service_provider');
//     const token = localStorage.getItem('authToken');
//     const loginTime = localStorage.getItem('loginTime');

//     if (storedProvider && token && loginTime) {
//       try {
//         const providerData = JSON.parse(storedProvider);
//         const currentTime = new Date().getTime();
//         const oneHour = 60 * 60 * 1000;

//         if (currentTime - parseInt(loginTime, 10) < oneHour) {
//           setProvider(providerData);
//         } else {
//           logout();
//         }
//       } catch {
//         logout();
//       }
//     }
//     setIsLoading(false);
//   }, []);

//   // 🔹 Login function
//   const login = async (
//     email: string,
//     password: string,
//     uniqueToken: string
//   ): Promise<{ success: boolean; error?: string }> => {
//     setIsLoading(true);
//     try {
//       const response = await axiosInstance.post('/api/admin/login', {
//         email,
//         password,
//         uniqueToken,
//       });

//       const result = response.data;

//       if (response.status === 200 && result.success) {
//         const token = result.token || result.data?.token;
//         if (!token) throw new Error('Token missing in response');

//         localStorage.setItem('authToken', token);
//         localStorage.setItem('loginTime', Date.now().toString());

//         let profileData = result.provider || result.data?.provider;

//         if (!profileData) {
//           const profileResponse = await axiosInstance.get('/api/admin/profile');
//           if (profileResponse.status === 200 && profileResponse.data.success) {
//             profileData = profileResponse.data.data;
//           } else {
//             throw new Error(profileResponse.data.message || 'Failed to fetch profile');
//           }
//         }

//         const providerData: ServiceProvider = {
//           id: profileData._id,
//           organizationName: profileData.organizationName,
//           organizationType: profileData.organizationType,
//           workRole: profileData.workRole,
//           email: profileData.email,
//           phone: profileData.phone,
//           address: profileData.address,
//           city: profileData.city,
//           state: profileData.state,
//           country: profileData.country,
//           createdAt: profileData.createdAt,
//           token,
//         };

//         setProvider(providerData);
//         localStorage.setItem('service_provider', JSON.stringify(providerData));
//         setIsLoading(false);
//         return { success: true };
//       } else {
//         setIsLoading(false);
//         return { success: false, error: result.message || 'Invalid credentials' };
//       }
//     } catch (error) {
//       let errorMessage = 'An unexpected error occurred';
//       if (error instanceof AxiosError) {
//         if (error.code === 'ERR_NETWORK') {
//           errorMessage = 'Unable to connect to the server. Please check your internet connection.';
//         } else if (error.response) {
//           errorMessage = error.response.data.message || 'Login failed.';
//         }
//       }
//       setIsLoading(false);
//       return { success: false, error: errorMessage };
//     }
//   };

//   // 🔹 Logout function
//   const logout = () => {
//     setProvider(null);
//     localStorage.removeItem('service_provider');
//     localStorage.removeItem('authToken');
//     localStorage.removeItem('loginTime');
//   };

//   return (
//     <ServiceAuthContext.Provider value={{ provider, login, logout, isLoading }}>
//       {children}
//     </ServiceAuthContext.Provider>
//   );
// };

// // 🔹 Custom hook for consuming context
// export const useServiceAuth = () => {
//   const context = useContext(ServiceAuthContext);
//   if (!context) throw new Error('useServiceAuth must be used within a ServiceAuthProvider');
//   return context;
// };






// ServiceAuthProvider.jsx (Corrected and cleaned)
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

  const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
  });

  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('authToken');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  useEffect(() => {
    const storedProvider = localStorage.getItem('service_provider');
    const token = localStorage.getItem('authToken');
    const loginTime = localStorage.getItem('loginTime');

    if (storedProvider && token && loginTime) {
      const providerData = JSON.parse(storedProvider);
      const currentTime = Date.now();
      const oneHour = 60 * 60 * 1000;

      if (currentTime - parseInt(loginTime) < oneHour) {
        setProvider(providerData);
      } else {
        logout();
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, uniqueToken: string) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post('/api/services/login', { email, password, uniqueToken }); // Corrected endpoint to /services/login assuming consistency
      const result = response.data;

      if (response.status === 200 && result.success) {
        const token = result.token;
        localStorage.setItem('authToken', token);
        localStorage.setItem('loginTime', Date.now().toString());

        let profileData = result.data;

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
        };

        setProvider(providerData);
        localStorage.setItem('service_provider', JSON.stringify(providerData));
        return { success: true };
      }
      return { success: false, error: result.message || 'Invalid credentials' };
    } catch (error) {
      let errorMessage = 'An error occurred';
      if (axios.isAxiosError(error)) {
        errorMessage = error.response?.data.message || errorMessage;
      }
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setProvider(null);
    localStorage.removeItem('service_provider');
    localStorage.removeItem('authToken');
    localStorage.removeItem('loginTime');
  };

  return (
    <ServiceAuthContext.Provider value={{ provider, login, logout, isLoading }}>
      {children}
    </ServiceAuthContext.Provider>
  );
};

export const useServiceAuth = () => {
  const context = useContext(ServiceAuthContext);
  if (!context) throw new Error('useServiceAuth must be used within ServiceAuthProvider');
  return context;
};