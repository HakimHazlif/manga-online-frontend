'use client';

import { CommentsContextType } from '@/features/comment/types/commentsContext';
import { createContext, ReactNode, useContext, useState } from 'react';
import { CommentRoutes } from '@/features/comment/services/comment.api.service';

const CommentsContext = createContext<CommentsContextType | null>(null);

const CommentsContextProvider = ({ children }: { children: ReactNode }) => {
  const [openCommentField, setOpenCommentField] = useState<string | null>(null);
  const [openCommentUpdate, setOpenCommentUpdate] = useState<string | null>(
    null,
  );
  const [commentRoute, setCommentRoute] = useState<CommentRoutes>('manga');
  const [commentId, setCommentId] = useState<string | undefined>(undefined);
  const [referenceId, setReferenceId] = useState<string | undefined>(undefined);

  return (
    <CommentsContext.Provider
      value={{
        openCommentField,
        setOpenCommentField,
        openCommentUpdate,
        setOpenCommentUpdate,
        commentId,
        setCommentId,
        commentRoute,
        setCommentRoute,
        referenceId,
        setReferenceId,
        // currentParentCommentId,
        // setCurrentParentCommentId,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
};

export const useCommentContext = () =>
  useContext(CommentsContext) as CommentsContextType;

export default CommentsContextProvider;
