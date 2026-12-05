import { Category } from '../../category/types/category';

export interface MangaStatus {
  id: string;
  label: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Manga {
  id: string;
  name: string;
  slug: string;
  statusId: string;
  author: string | null;
  otherNames: string | null;
  releaseDate: string;
  summary: string;
  cover: number | null;
  hot: number | null;
  caution: number;
  views: number;
  bulkStatus: string | null;
  artist: string | null;
  typeId: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
  categories?: Category[];
  status?: MangaStatus;
  rating?: MangaRating;
  bookmarksCount?: number;
  favoritesCount?: number;
}

export interface UpdateMangaBody {
  name?: string;
  slug?: string;
  statusId?: string;
  hot?: boolean;
}

export interface CreateMangaBody {
  name: string;
  slug: string;
  statusId: string;
  author?: string;
  artist?: string;
  otherNames?: string;
  releaseDate?: string;
  summary?: string;
  caution?: boolean;
}
