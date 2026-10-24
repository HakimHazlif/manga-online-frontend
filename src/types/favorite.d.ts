export type FavoritesCount = {
  favoritesCount: number;
};

export interface Favorite {
  id: string;
  userId: string;
  mangaId: string;
  chapterId: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface MangaFavorite {
  id: string;
  userId: string;
  mangaId: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface ChapterFavorite {
  id: string;
  userId: string;
  chapterId: string;
  createdAt: Date;
  updatedAt: Date;
}
