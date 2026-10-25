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
  id: string;
  userId: string;
  mangaId: string;
  chapterId: string;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}

// TODO: convert all ID fields to string
export interface MangaBookmark {
  id: string;
  userId: string;
  mangaId: string;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChapterBookmark {
  id: string;
  userId: string;
  chapterId: string;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}
