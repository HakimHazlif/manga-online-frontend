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

// TODO: convert all ID fields to string
export interface MangaBookmark {
  id: number;
  userId: number;
  mangaId: number;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChapterBookmark {
  id: number;
  userId: number;
  chapterId: number;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}
