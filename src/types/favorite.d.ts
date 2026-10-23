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
export interface MangaFavorite {
  id: number;
  userId: number;
  mangaId: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface ChapterFavorite {
  id: number;
  userId: number;
  chapterId: number;
  createdAt: Date;
  updatedAt: Date;
}
