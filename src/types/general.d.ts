export type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};

export interface ClientImage {
  file: File;
  imageUrl: string | ArrayBuffer | null | undefined;
  id: number;
}
