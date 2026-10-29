import { SetStateAction } from 'react';
import { CommentRoutes } from '../services/comment.api.service';
import { Comment } from './comment';

export interface CommentsContextType {
  openCommentField: string | null;
  setOpenCommentField: Dispatch<SetStateAction<string | null>>;
  openCommentUpdate: string | null;
  setOpenCommentUpdate: Dispatch<SetStateAction<string | null>>;
  commentId: string | undefined;
  setCommentId: Dispatch<SetStateAction<string | undefined>>;
  commentRoute: CommentRoutes;
  setCommentRoute: Dispatch<SetStateAction<CommentRoutes>>;
  referenceId: string | undefined;
  setReferenceId: Dispatch<SetStateAction<string | undefined>>;
  // currentParentCommentId: string | undefined;
  // setCurrentParentCommentId: Dispatch<SetStateAction<string | undefined>>;
}
