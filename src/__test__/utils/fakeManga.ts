import { Manga } from '@/types/manga';

export const mangaTest: Manga = {
  id: 1,
  name: 'One Piece',
  slug: 'one-piece-',
  statusId: 1,
  author: 'Someone',
  otherNames: '',
  releaseDate: '1995',
  summary: '',
  cover: 1,
  hot: 1,
  caution: 1,
  views: 1000,
  bulkStatus: '',
  artist: null,
  typeId: 1,
  userId: 1,
  createdAt: new Date('2025-02-25'),
  updatedAt: new Date('2025-02-25'),
  categories: [
    {
      id: 1,
      name: 'أكشن',
      slug: 'action',
      createdAt: new Date('2025-02-25'),
      updatedAt: new Date('2025-02-25'),
    },
    {
      id: 2,
      name: 'قتال',
      slug: 'fight',
      createdAt: new Date('2025-02-25'),
      updatedAt: new Date('2025-02-25'),
    },
  ],
  status: {
    id: 1,
    label: 'مستمر',
    createdAt: new Date('2025-02-25'),
    updatedAt: new Date('2025-02-25'),
  },
};
