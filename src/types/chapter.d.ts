export interface PageTypes {
  id: number;
  image: string;
  slug: number;
  external: number;
  chapterId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Chapter {
  id: number;
  slug: string;
  name: string;
  number: string;
  volume: number | null;
  views: number;
  mangaId: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  prevSlug?: string | null;
  nextSlug?: string | null;
  pages?: PageTypes[];
}
