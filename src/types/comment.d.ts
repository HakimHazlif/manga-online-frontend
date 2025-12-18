import { CommentableTypes, CommentStatus } from './enums';
import { MemeberUser } from './user';

export type Reactions = 'like' | 'love' | 'haha' | 'wow' | 'sad' | 'angry';

export type ReactionType = {
  name: Reactions;
  arabicName: string;
  Icon: IconType;
  iconColor: string;
};

export interface ReactionResponse {
  id: number;
  reactionType: Reactions;
  userId: number;
  commentId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CommentImage {
  id: number;
  commentId: number;
  imageUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ContainerComment {
  commentableType: CommentableTypes;
  commentableId: number;
}

export interface Comment {
  id: number;
  content: string;
  commentableType: CommentableTypes;
  commentableId: number;
  status: CommentStatus;
  userId: number;
  user: MemeberUser;
  repliesCount: number;
  images: CommentImage[];
  reactions: ReactionResponse[];
  createdAt: Date;
  updatedAt: Date;
  containerComment?: ContainerComment | null;
}

export interface CreateCommentRequest {
  content: string;
  images: File[];
  status?: CommentStatus;
}

export interface UpdateCommentRequest {
  content?: string;
  status?: CommentStatus;
}

export interface CommentRequest {
  content: string;
  images?: (File | null | undefined)[];
}
