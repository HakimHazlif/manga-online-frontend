import { CommentApiService } from '../../services/comment.api.service';

export class MangaCommentApiService extends CommentApiService {
  constructor() {
    super('manga');
  }
}

export const mangaCommentApiService = new MangaCommentApiService();
