import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { queryClient } from '@/config/reactQuery';
import { AUTH_SERVICE } from '@/services/auth';
import { logAuth, logger, LogContext } from '@/utils/logger';
import { setSentryUser, clearSentryUser } from '@/config/sentry';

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
      logger.setContext(LogContext.AUTH);
      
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
        logger.debug("No user data found in storage, clearing storage");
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
      
      setSentryUser(userId, email, name);
      logAuth.info("User loaded from storage successfully", { 
        userId, 
        email,
        role,
      });
      setUser(userData);
    } catch (error) {
      logAuth.error('Error loading user from storage', error as Error);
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

      // Establecer usuario en Sentry
      setSentryUser(userData.userId, userData.email, userData.name);
      logAuth.info("User login and storage successful", { 
        userId: userData.userId,
        email: userData.email,
        role: userData.rol,
      });

      setUser(userData);
    } catch (error) {
      logAuth.error('Error saving user to storage', error as Error, {
        userId: userData.userId,
        email: userData.email,
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      const userId = user?.userId;
      setUser(null);
      queryClient.clear();
      clearSentryUser();
      
      try {
        await AUTH_SERVICE.logout();
        logAuth.info("Backend logout successful", { userId });
      } catch (error) {
        logAuth.warn('Backend logout failed, continuing with local logout', undefined, { userId });
      }

      await AsyncStorage.clear();
      logger.debug("User data cleared from storage");
    } catch (error) {
      logAuth.error('Error during logout', error as Error);
      setUser(null);
      queryClient.clear();
      clearSentryUser();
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

      // Actualizar usuario en Sentry si el email cambió
      if (updates.email) {
        setSentryUser(user.userId, updates.email, updatedUser.name);
      }

      logAuth.info("User data updated successfully", { 
        userId: user.userId,
        updates: Object.keys(updates),
      });
    } catch (error) {
      logAuth.error('Error updating user', error as Error, {
        userId: user.userId,
      });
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