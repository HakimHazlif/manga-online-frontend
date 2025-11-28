import { OAuthProviders } from './auth.enum';

export type MemeberUser = {
  id: number;
  username: string;
  avatar: string | null;
  providerId?: string | null;
};

export type User = {
  id: number;
  providerId?: string | null;
  authProvider?: OAuthProviders;
  username: string;
  email: string;
  bio: string | null;
  avatar: string | null;
  createdAt: string;
  updatedAt: string;
  lastLogin: string;
};

export type UserData = User & { theme: ThemeStatus };
