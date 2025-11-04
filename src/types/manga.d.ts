import { Category } from './category';

export type MangaRating = {
  score: number;
  count?: number;
};

export interface MangaStatus {
  id: number;
  label: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Manga {
  id: number;
  name: string;
  slug: string;
  statusId: number;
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
  typeId: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  categories: Category[];
  status: MangaStatus;
}
