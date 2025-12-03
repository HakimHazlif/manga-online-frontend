export type CategoryType = 'manga' | 'chapters' | 'posts';

type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};
