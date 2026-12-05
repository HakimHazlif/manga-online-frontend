import { DASHBOARD_QUERY_KEY } from '@/features/dashboard/utils/queryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { MangaApiService } from '../services/manga.api.service';
import { MY_MANGA_QUERY_KEY } from './useMyManga';

export const useHotMangaToggle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, hot }: { id: string; hot: boolean }) =>
      MangaApiService.update({ id, body: { hot } }),
    onSuccess: (_, { hot }) => {
      queryClient.invalidateQueries({ queryKey: [DASHBOARD_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [MY_MANGA_QUERY_KEY] });
      toast.success(
        hot ? 'أضيفت المانجا إلى الساخنة' : 'أزيلت المانجا من الساخنة',
      );
    },
    onError: (error: Error) =>
      toast.error(error.message || 'فشل تحديث المانجا الساخنة'),
  });
};
