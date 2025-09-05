export type User = {
  id: number;
  username: string;
  email: string;
  bio: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
  lastLogin: string;
};

export enum ThemeStatus {
  Light = 'light',
  Dark = 'dark',
}

export type UserData = User & { theme: ThemeStatus };
