import FlexContainer from '@/components/ui/containers/FlexContainer';
import CommentReaction from './CommentReaction';
import ReplyButton from './ReplyButton';
import { useState } from 'react';
import CommentForm from '@/components/ui/forms/CommentForm';

const CommentActions = () => {
  const [openCommentField, setOpenCommentField] = useState<boolean>(false);

  return (
    <div className="mt-4 mr-8">
      <FlexContainer jusifyContent="">
        <CommentReaction />
        <ReplyButton setOpenCommentField={setOpenCommentField} />
      </FlexContainer>

      {openCommentField && (
        <div className="mt-3">
          <CommentForm rows={2} addCancelButton />
        </div>
      )}
    </div>
  );
};

export default CommentActions;
