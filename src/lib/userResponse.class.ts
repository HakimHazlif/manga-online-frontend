import { User, UserData } from '@/types/user';
import { ThemeStatus } from '@/types/user.enum';

export class UserResponse {
  user: User;
  theme: ThemeStatus;

  constructor(userResponse: UserData) {
    this.user = {
      id: userResponse.id,
      username: userResponse.username,
      email: userResponse.email,
      bio: userResponse.bio,
      avatar: userResponse.avatar,
      createdAt: userResponse.createdAt,
      updatedAt: userResponse.updatedAt,
      lastLogin: userResponse.lastLogin,
    };
    this.theme = userResponse.theme as ThemeStatus;
  }
}
