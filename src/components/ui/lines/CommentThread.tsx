const CommentThread = ({
  depth,
  isLast,
  threadLineColor,
}: {
  depth: number;
  isLast: boolean;
  threadLineColor: string;
}) => {
  return (
    <>
      {depth > 0 && (
        <>
          {/* this line hides the excess tail of the main line. consider it as a child swallows his parent's tail */}
          {isLast && (
            <div
              className={`absolute border-background border-l-4 -right-[31px] top-0 h-full z-20`}
            ></div>
          )}

          {/* the horizontal line for children avatars */}
          <div
            className={`absolute ${threadLineColor} border-b-2 border-r-2 -right-[30px] top-0 w-7.5 h-4.5 rounded-br-xl z-20 `}
          ></div>
        </>
      )}
    </>
  );
};

export default CommentThread;
