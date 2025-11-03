import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TAuthUser = {
  userId: string;
  email: string;
  name: string;
  lastName: string;
  role: "admin" | "customer" | "staff" | "ADMIN" | "CUSTOMER" | "STAFF";
  isVerified: boolean;
};

type TAuthContext = {
  user: TAuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (userData: TAuthUser, tokens: { accessToken: string; refreshToken: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<TAuthUser>) => Promise<void>;
};

const AuthContext = createContext<TAuthContext | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<TAuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Storage keys
  const STORAGE_KEYS = {
    USER_ID: 'userId',
    USER_NAME: 'userName',
    USER_EMAIL: 'userEmail',
    USER_LAST_NAME: 'userLastName',
    USER_ROLE: 'userRole',
    USER_IS_VERIFIED: 'userIsVerified',
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
  } as const;

  // Load user data from storage on app start
  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const loadUserFromStorage = async () => {
    try {
      setIsLoading(true);
      
      const [userId, name, email, lastName, role, isVerified] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.USER_ID),
        AsyncStorage.getItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_EMAIL),
        AsyncStorage.getItem(STORAGE_KEYS.USER_LAST_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE),
        AsyncStorage.getItem(STORAGE_KEYS.USER_IS_VERIFIED),
      ]);

      if (userId && name && email) {
        const userData: TAuthUser = {
          userId,
          name,
          email,
          lastName: lastName || '',
          role: (role as TAuthUser['role']) || 'customer',
          isVerified: isVerified === 'true',
        };
        
        setUser(userData);
      }
    } catch (error) {
      console.error('Error loading user from storage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (userData: TAuthUser, tokens: { accessToken: string; refreshToken: string }) => {
    try {
      // Save user data to storage
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.USER_ID, userData.userId),
        AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, userData.name),
        AsyncStorage.setItem(STORAGE_KEYS.USER_EMAIL, userData.email),
        AsyncStorage.setItem(STORAGE_KEYS.USER_LAST_NAME, userData.lastName),
        AsyncStorage.setItem(STORAGE_KEYS.USER_ROLE, userData.role),
        AsyncStorage.setItem(STORAGE_KEYS.USER_IS_VERIFIED, userData.isVerified.toString()),
        AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken),
        AsyncStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken),
      ]);

      setUser(userData);
    } catch (error) {
      console.error('Error saving user to storage:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Clear all user data from storage
      await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.USER_ID),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_EMAIL),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_LAST_NAME),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_ROLE),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_IS_VERIFIED),
        AsyncStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN),
        AsyncStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN),
      ]);

      setUser(null);
    } catch (error) {
      console.error('Error clearing user storage:', error);
      throw error;
    }
  };

  const updateUser = async (updates: Partial<TAuthUser>) => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...updates };

      // Update storage with new data
      const storageUpdates = [];
      if (updates.name !== undefined) {
        storageUpdates.push(AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, updates.name));
      }
      if (updates.lastName !== undefined) {
        storageUpdates.push(AsyncStorage.setItem(STORAGE_KEYS.USER_LAST_NAME, updates.lastName));
      }
      if (updates.email !== undefined) {
        storageUpdates.push(AsyncStorage.setItem(STORAGE_KEYS.USER_EMAIL, updates.email));
      }
      if (updates.isVerified !== undefined) {
        storageUpdates.push(AsyncStorage.setItem(STORAGE_KEYS.USER_IS_VERIFIED, updates.isVerified.toString()));
      }

      await Promise.all(storageUpdates);
      setUser(updatedUser);
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  const contextValue: TAuthContext = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para usar el contexto de autenticación
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};