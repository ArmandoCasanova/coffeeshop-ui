export type TUser = {
  userId: string;
  role: string;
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
  currentPassword: string;
  newPassword: string;
};
