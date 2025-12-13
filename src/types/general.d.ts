export type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};

export type ClientImage = {
  file: File;
  preview: string | ArrayBuffer | null | undefined;
  id: number;
};
