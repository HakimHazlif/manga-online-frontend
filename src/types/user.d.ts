export type User = {
  id: number;
  username: string;
  email: string;
  bio: string | null;
  avatar: string | null;
  createdAt: string;
  updatedAt: string;
  lastLogin: string;
};

export type UserData = User & { theme: ThemeStatus };
