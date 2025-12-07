export type CategoryType = 'manga' | 'chapters' | 'posts' | 'reply';

type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};
