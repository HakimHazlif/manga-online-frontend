export enum BookmarkStatus {
  Reading = 'reading',
  Completed = 'completed',
  OnHold = 'on_hold',
  Planned = 'planned',
}

export interface Bookmark {
  id: number;
  userId: number;
  mangaId: number;
  chapterId: number;
  status: BookmarkStatus;
  createdAt: Date;
  updatedAt: Date;
}
