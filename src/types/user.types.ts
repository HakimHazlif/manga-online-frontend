export type User = {
  id: string;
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
