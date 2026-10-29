import { CommentApiService } from '../../services/comment.api.service';

export class ChapterCommentApiService extends CommentApiService {
  constructor() {
    super('chapters');
  }
}

export const chapterCommentApiService = new ChapterCommentApiService();
