// User Models - Basados en los schemas del backend

export type TUser = {
  userId: string;
  rol: string;
  name: string;
  lastName: string;
  email: string;
  birthDate: string | null;
  points: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TUserUpdate = {
  name?: string;
  lastName?: string;
  email?: string;
  birthDate?: string;
};

export type TUserPoints = {
  userId: string;
  points: number;
};

export type TChangePassword = {
  oldPassword: string;
  newPassword: string;
};
