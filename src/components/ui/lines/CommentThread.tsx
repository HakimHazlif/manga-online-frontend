const CommentThread = ({
  depth,
  isLast,
  threadLineColor,
  repliesCount,
}: {
  depth: number;
  isLast: boolean;
  threadLineColor: string;
  repliesCount: number;
}) => {
  return (
    <>
      {depth > 0 && (
        <>
          {/* this line hides the excess tail of the main line. consider it as a child swallows his parent's tail */}
          {isLast && (
            <div
              className={`absolute border-background border-l-4 -right-[31px] top-0 h-full z-10 `}
            ></div>
          )}

          {/* the horizontal line for children avatars */}
          <div
            className={`absolute ${threadLineColor} border-b-2 border-r-2 -right-[30px] top-0 w-7.5 h-4.5 rounded-br-xl z-20`}
          ></div>
        </>
      )}
      {repliesCount > 0 && (
        // The main line. this take the full height of comment and that produces an excess tail
        <div
          className={`absolute ${threadLineColor} border-l-2 right-3.5 top-0 h-full`}
        ></div>
      )}
    </>
  );
};

export default CommentThread;
