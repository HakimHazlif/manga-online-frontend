import { getChapterComments } from '@/services/chapter.action';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

export const useChpaterComments = () => {
  const chapterId = Number(useParams().chapterId) as number;

  const { error, isLoading, data } = useQuery({
    queryKey: ['chapterComment', chapterId],
    queryFn: () => getChapterComments(chapterId),
    enabled: !!chapterId,
  });

  return { isLoading, error, chapterComments: data };
};
