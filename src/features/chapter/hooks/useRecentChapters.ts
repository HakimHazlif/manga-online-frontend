'use client';

import { useQuery } from '@tanstack/react-query';
import { DASHBOARD_QUERY_KEY } from '../../dashboard/utils/queryKeys';
import { ChapterApiService } from '@/features/chapter/services/chapter.api.service';

export const useRecentChapters = () =>
  useQuery({
    queryKey: [DASHBOARD_QUERY_KEY, 'recentChapters'],
    queryFn: () => ChapterApiService.getRecent(),
  });
