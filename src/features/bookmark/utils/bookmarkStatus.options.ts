import {
  BookmarkStatus,
  BookmarkStatusOption,
} from '@/features/bookmark/types/bookmark.type';

export const bookmarkStatusOptions: BookmarkStatusOption[] = [
  {
    label: 'أخطط لقراءته',
    value: BookmarkStatus.Planned,
  },
  {
    label: 'أقرأ حاليا',
    value: BookmarkStatus.Reading,
  },
  {
    label: 'مكتمل',
    value: BookmarkStatus.Completed,
  },
  {
    label: 'متوقف مؤقتا',
    value: BookmarkStatus.OnHold,
  },
];
