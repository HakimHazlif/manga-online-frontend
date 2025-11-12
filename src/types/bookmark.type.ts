export enum BookmarkStatus {
  Reading = 'reading',
  Completed = 'completed',
  OnHold = 'on_hold',
  Planned = 'planned',
}

export type BookmarkStatusOption = {
  label: string;
  value: BookmarkStatus;
};

export type BookmarksCount = {
  bookmarksCount: number;
};

export interface Bookmark {
  id: number;
  userId: number;
  mangaId: number;
  chapterId: number;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}
