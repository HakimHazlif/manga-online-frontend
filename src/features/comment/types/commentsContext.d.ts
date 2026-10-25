export interface CommentsContextType {
  openCommentField: string | null;
  setOpenCommentField: Dispatch<SetStateAction<string | null>>;
  openCommentUpdate: string | null;
  setOpenCommentUpdate: Dispatch<SetStateAction<string | null>>;
  currentItemData: { itemId: string; category: CommentableTypes } | undefined;
  setCurrentItemData: Dispatch<
    SetStateAction<{ itemId: string; category: CommentableTypes } | undefined>
  >;
  currentParentCommentId: string | undefined;
  setCurrentParentCommentId: Dispatch<SetStateAction<string | undefined>>;
}
