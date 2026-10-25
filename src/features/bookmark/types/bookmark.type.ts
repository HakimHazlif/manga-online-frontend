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
