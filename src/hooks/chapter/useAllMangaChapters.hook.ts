import { getRequest } from '@/lib/fetchData';
import { Chapter } from '@/types/chapter';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';

const URL_API = `${process.env.API_URL_BASE}`;

export const useAllMangaChapters = () => {
  const { slug } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['all-chapters', slug],
    queryFn: async () =>
      await getRequest.fetchSingleItemData<Chapter[]>(
        `${URL_API}/manga/slug/${slug}/all-chapters`,
      ),
    enabled: !!slug,
    staleTime: 1000 * 60 * 60 * 24,
  });

  return { chapters: data, isLoading };
};
