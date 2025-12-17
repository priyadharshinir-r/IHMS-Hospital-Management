'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, LoginCredentials, RegisterData, AuthContextType, AuthState } from '@/types/auth';

// Mock user database for demo
const mockUsers: User[] = [
  {
    id: '1',
    email: 'md@apollohospital.com',
    name: 'Dr. Sarah Johnson',
    role: 'MD_ADMIN',
    department: 'Administration',
    phoneNumber: '+1-555-0101',
    isActive: true,
    createdAt: new Date('2023-01-15'),
    lastLogin: new Date(),
  },
  {
    id: '2',
    email: 'ceo@apollohospital.com',
    name: 'Michael Chen',
    role: 'CEO_ADMIN',
    department: 'Executive',
    phoneNumber: '+1-555-0102',
    isActive: true,
    createdAt: new Date('2023-02-01'),
    lastLogin: new Date(),
  },
  {
    id: '3',
    email: 'doctor@apollohospital.com',
    name: 'Dr. Robert Williams',
    role: 'DOCTOR',
    department: 'Cardiology',
    licenseNumber: 'MD-12345',
    phoneNumber: '+1-555-0103',
    isActive: true,
    createdAt: new Date('2023-03-10'),
    lastLogin: new Date(),
  },
  {
    id: '4',
    email: 'nurse@apollohospital.com',
    name: 'Emily Davis',
    role: 'NURSE',
    department: 'Emergency',
    phoneNumber: '+1-555-0104',
    isActive: true,
    createdAt: new Date('2023-04-05'),
    lastLogin: new Date(),
  },
  {
    id: '5',
    email: 'pharmacist@apollohospital.com',
    name: 'James Wilson',
    role: 'PHARMACIST',
    department: 'Pharmacy',
    licenseNumber: 'PH-67890',
    phoneNumber: '+1-555-0105',
    isActive: true,
    createdAt: new Date('2023-05-12'),
    lastLogin: new Date(),
  },
  {
    id: '6',
    email: 'lab@apollohospital.com',
    name: 'Maria Garcia',
    role: 'LAB_TECHNICIAN',
    department: 'Laboratory',
    licenseNumber: 'LT-11223',
    phoneNumber: '+1-555-0106',
    isActive: true,
    createdAt: new Date('2023-06-08'),
    lastLogin: new Date(),
  },
  {
    id: '7',
    email: 'reception@apollohospital.com',
    name: 'Lisa Anderson',
    role: 'RECEPTIONIST',
    department: 'Front Desk',
    phoneNumber: '+1-555-0107',
    isActive: true,
    createdAt: new Date('2023-07-15'),
    lastLogin: new Date(),
  },
  {
    id: '8',
    email: 'billing@apollohospital.com',
    name: 'David Brown',
    role: 'BILLING_STAFF',
    department: 'Finance',
    phoneNumber: '+1-555-0108',
    isActive: true,
    createdAt: new Date('2023-08-20'),
    lastLogin: new Date(),
  },
  {
    id: '9',
    email: 'emergency@apollohospital.com',
    name: 'Jennifer Martinez',
    role: 'EMERGENCY_STAFF',
    department: 'Emergency',
    phoneNumber: '+1-555-0109',
    isActive: true,
    createdAt: new Date('2023-09-10'),
    lastLogin: new Date(),
  },
  {
    id: '10',
    email: 'it@apollohospital.com',
    name: 'Alex Thompson',
    role: 'IT_ADMIN',
    department: 'IT',
    phoneNumber: '+1-555-0110',
    isActive: true,
    createdAt: new Date('2023-10-05'),
    lastLogin: new Date(),
  },
  {
    id: '11',
    email: 'audit@apollohospital.com',
    name: 'Patricia Miller',
    role: 'QUALITY_AUDITOR',
    department: 'Quality Assurance',
    licenseNumber: 'QA-44556',
    phoneNumber: '+1-555-0111',
    isActive: true,
    createdAt: new Date('2023-11-12'),
    lastLogin: new Date(),
  },
];

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: User }
  | { type: 'REGISTER_FAILURE'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('ihms_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      } catch (error) {
        localStorage.removeItem('ihms_user');
      }
    }
  }, []);

  const login = async (credentials: LoginCredentials) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find user in mock database
      const user = mockUsers.find(u => u.email === credentials.email);
      
      if (!user) {
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid email or password' });
        return;
      }
      
      // In a real app, you would verify the password here
      // For demo purposes, we'll accept any password for existing users
      if (!credentials.password) {
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Password is required' });
        return;
      }
      
      // Update last login
      const updatedUser = {
        ...user,
        lastLogin: new Date(),
      };
      
      // Save to localStorage
      localStorage.setItem('ihms_user', JSON.stringify(updatedUser));
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: updatedUser });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Login failed. Please try again.' });
    }
  };

  const register = async (data: RegisterData) => {
    dispatch({ type: 'REGISTER_START' });
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Validate input
      if (data.password !== data.confirmPassword) {
        dispatch({ type: 'REGISTER_FAILURE', payload: 'Passwords do not match' });
        return;
      }
      
      if (data.password.length < 8) {
        dispatch({ type: 'REGISTER_FAILURE', payload: 'Password must be at least 8 characters' });
        return;
      }
      
      // Check if email already exists
      if (mockUsers.some(u => u.email === data.email)) {
        dispatch({ type: 'REGISTER_FAILURE', payload: 'Email already registered' });
        return;
      }
      
      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        email: data.email,
        name: data.name,
        role: data.role,
        department: data.department,
        licenseNumber: data.licenseNumber,
        phoneNumber: data.phoneNumber,
        isActive: true,
        createdAt: new Date(),
        lastLogin: new Date(),
      };
      
      // In a real app, you would save this to your database
      mockUsers.push(newUser);
      
      // Save to localStorage
      localStorage.setItem('ihms_user', JSON.stringify(newUser));
      
      dispatch({ type: 'REGISTER_SUCCESS', payload: newUser });
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE', payload: 'Registration failed. Please try again.' });
    }
  };

  const logout = () => {
    localStorage.removeItem('ihms_user');
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}