import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { queryClient } from '@/config/reactQuery';
import { AUTH_SERVICE } from '@/services/auth';

export type TAuthUser = {
  userId: string;
  email: string;
  name: string;
  lastName: string;
  rol: "admin" | "customer" | "staff" | "ADMIN" | "CUSTOMER" | "STAFF";
  isVerified: boolean;
  points?: number;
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

  const STORAGE_KEYS = {
    USER_ID: 'userId',
    USER_NAME: 'userName',
    USER_EMAIL: 'userEmail',
    USER_LAST_NAME: 'userLastName',
    USER_ROLE: 'userRole',
    USER_IS_VERIFIED: 'userIsVerified',
    USER_POINTS: 'userPoints',
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
  } as const;

  useEffect(() => {
    loadUserFromStorage();
  }, []);

  useEffect(() => {
    queryClient.removeQueries();
    queryClient.cancelQueries();
  }, [user?.userId]);

  const loadUserFromStorage = async () => {
    try {
      setIsLoading(true);
      
      const [userId, name, email, lastName, role, isVerified, points, accessToken] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.USER_ID),
        AsyncStorage.getItem(STORAGE_KEYS.USER_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_EMAIL),
        AsyncStorage.getItem(STORAGE_KEYS.USER_LAST_NAME),
        AsyncStorage.getItem(STORAGE_KEYS.USER_ROLE),
        AsyncStorage.getItem(STORAGE_KEYS.USER_IS_VERIFIED),
        AsyncStorage.getItem(STORAGE_KEYS.USER_POINTS),
        AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN),
      ]);

      if (!userId || !name || !email || !accessToken) {
        await AsyncStorage.clear();
        setUser(null);
        return;
      }

      const userData: TAuthUser = {
        userId,
        name,
        email,
        lastName: lastName || '',
        rol: (role as TAuthUser['rol']) || 'customer',
        isVerified: isVerified === 'true',
        points: parseFloat(points || '0'),
      };
      
      setUser(userData);
    } catch (error) {
      console.error('Error loading user from storage:', error);
      await AsyncStorage.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (userData: TAuthUser, tokens: { accessToken: string; refreshToken: string }) => {
    try {
      await AsyncStorage.clear();
      queryClient.clear();

      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.USER_ID, userData.userId),
        AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, userData.name),
        AsyncStorage.setItem(STORAGE_KEYS.USER_EMAIL, userData.email),
        AsyncStorage.setItem(STORAGE_KEYS.USER_LAST_NAME, userData.lastName),
        AsyncStorage.setItem(STORAGE_KEYS.USER_ROLE, userData.rol),
        AsyncStorage.setItem(STORAGE_KEYS.USER_IS_VERIFIED, userData.isVerified.toString()),
        AsyncStorage.setItem(STORAGE_KEYS.USER_POINTS, (userData.points ?? 0).toString()),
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
      setUser(null);
      queryClient.clear();
      
      try {
        await AUTH_SERVICE.logout();
      } catch (error) {
        console.error('Error calling backend logout:', error);
      }

      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error during logout:', error);
      setUser(null);
      queryClient.clear();
      await AsyncStorage.clear();
      throw error;
    }
  };

  const updateUser = async (updates: Partial<TAuthUser>) => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...updates };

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
      if (updates.points !== undefined) {
        storageUpdates.push(AsyncStorage.setItem(STORAGE_KEYS.USER_POINTS, updates.points.toString()));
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

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};