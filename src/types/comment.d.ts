export interface CommentImage {
  id: number;
  commentType: 'comment' | 'reply';
  commentId: number;
  imageUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reply {
  id: number;
  content: string;
  commentId: number;
  status: 'active' | 'inactive';
  userId: number;
  user: {
    id: number;
    username: string;
    avatar: string | null;
  };
  images: CommentImage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: number;
  content: string;
  commentableType: 'manga' | 'chapters' | 'posts';
  commentableId: number;
  status: 'active' | 'inactive';
  userId: number;
  user: {
    id: number;
    username: string;
    avatar: string | null;
  };
  replies: Reply[];
  images: CommentImage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CommentRequest {
  content: string;
  images: { imageUrl: string }[];
  status?: 'active' | 'inactive';
}
