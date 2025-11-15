export type FavoritesCount = {
  favoritesCount: number;
};

export interface Favorite {
  id: number;
  userId: number;
  mangaId: number;
  chapterId: number;
  createdAt: Date;
  updatedAt: Date;
}
