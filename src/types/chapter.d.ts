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
}
