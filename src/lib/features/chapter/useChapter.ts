import { getChapterOfManga } from '@/lib/actions/chapter.action';
import { useQuery } from '@tanstack/react-query';

export const useChapter = (mangaId: number) => {
  const { data, isLoading } = useQuery({
    queryKey: ['chapter', mangaId],
    queryFn: () => getChapterOfManga(mangaId),
    enabled: !!mangaId,
  });

  return { chapters: data?.[0], pagination: data?.[1], isLoading };
};
