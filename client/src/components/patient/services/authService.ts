import axios, { AxiosResponse } from 'axios';

const API_URL = import.meta.env.VITE_API_URL + '/api/patients';

// Attach token to every request
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_URL}/refresh-token`, {
            refreshToken,
          });

          const { token, refreshToken: newRefreshToken } = response.data;
          localStorage.setItem('token', token);
          localStorage.setItem('refreshToken', newRefreshToken);

          originalRequest.headers.Authorization = `Bearer ${token}`;
          return axios(originalRequest);
        }
      } catch (refreshError) {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Interfaces
interface VerifyPayload {
  otp: string;
}

interface ResendVerificationPayload {
  email?: string;
  phone?: string;
}

interface RegisterPayload {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Non-binary' | 'Other' | 'Prefer not to say';
}

interface LoginPayload {
  identifier: string;
  password: string;
}

interface ForgotPasswordPayload {
  email: string;
}

interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

interface AuthResponse {
  token?: string;
  refreshToken?: string;
  patient?: { 
    id: string; 
    isVerified?: boolean;
    verificationChannel?: 'email' | 'phone';
    maskedValue?: string;
  };
  message?: string;
  verificationChannel?: 'email' | 'phone';
  maskedValue?: string;
}

interface ProfileResponse {
  _id: string;
  fullName: string;
  email?: string;
  phone?: string;
  dateOfBirth: Date;
  gender: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Enhanced error handler
const handleApiError = (error: any): never => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      const message =
        error.response.data?.message ||
        error.response.data?.error ||
        `Request failed with status ${error.response.status}`;
      throw new Error(message);
    } else if (error.request) {
      throw new Error('No response from server. Please check your connection.');
    }
  }
  throw new Error(error.message || 'An unexpected error occurred');
};

// API functions
export const register = async (payload: RegisterPayload): Promise<AxiosResponse<AuthResponse>> => {
  try {
    console.log("Register payload:", payload);
    const { fullName, email, phone, password, dateOfBirth, gender } = payload;
    console.log("sullname:", fullName);
    return await axios.post(`${API_URL}/register`, {
      fullName,
      email,
      phone,
      password,
      dateOfBirth,
      gender,
    });
  } catch (error) {
    return handleApiError(error);
  }
};

export const verify = async (otp: string): Promise<AxiosResponse<AuthResponse>> => {
  try {
    console.log("enter------------1")
    return await axios.post(`${API_URL}/verify-otp`, { otp });
  } catch (error) {
    return handleApiError(error);
  }
};

export const resendVerification = async (
  payload: ResendVerificationPayload
): Promise<AxiosResponse<{ message: string }>> => {
  try {
    return await axios.post(`${API_URL}/resend-otp`, payload);
  } catch (error) {
    return handleApiError(error);
  }
};

export const login = async (payload: LoginPayload): Promise<AxiosResponse<AuthResponse>> => {
  try {
    const response = await axios.post(`${API_URL}/login`, payload);
    return response;
  } catch (error: any) {
    console.error("Login error:", error.response?.data || error.message);
    throw error;
  }
};

export const forgotPassword = async (
  payload: ForgotPasswordPayload
): Promise<AxiosResponse<{ message: string }>> => {
  try {
    return await axios.post(`${API_URL}/forgot-password`, payload);
  } catch (error) {
    return handleApiError(error);
  }
};

export const resetPassword = async (
  payload: ResetPasswordPayload
): Promise<AxiosResponse<{ message: string }>> => {
  try {
    return await axios.post(`${API_URL}/reset-password`, payload);
  } catch (error) {
    return handleApiError(error);
  }
};

export const getProfile = async (): Promise<AxiosResponse<ProfileResponse>> => {
  try {
    return await axios.get(`${API_URL}/profile`);
  } catch (error) {
    return handleApiError(error);
  }
};

export const refreshToken = async (
  refreshToken: string
): Promise<AxiosResponse<{ token: string; refreshToken: string }>> => {
  try {
    return await axios.post(`${API_URL}/refresh-token`, { refreshToken });
  } catch (error) {
    return handleApiError(error);
  }
};

export const logout = async (): Promise<AxiosResponse<{ message: string }>> => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      delete axios.defaults.headers.common['Authorization'];
      
      return { 
        data: { message: 'Logged out successfully (no refresh token found)' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {} as any
      };
    }
  
    const response = await axios.post(`${API_URL}/logout`, { refreshToken });

    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    delete axios.defaults.headers.common['Authorization'];
    
    return response;
  } catch (error) {
    console.error('Logout API error:', error);
    
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    delete axios.defaults.headers.common['Authorization'];
  
    return { 
      data: { message: 'Logged out successfully (client-side cleanup completed)' },
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {} as any
    };
  }
};