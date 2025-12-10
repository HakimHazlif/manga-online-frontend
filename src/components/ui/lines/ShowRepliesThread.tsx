const ShowRepliesThread = ({
  threadLineColor,
}: {
  threadLineColor: string;
}) => {
  return (
    <>
      {/* horizonal line for button */}
      <div
        className={`absolute ${threadLineColor} border-b-2 border-r-2 -right-7.5 bottom-2 w-6 h-4.5 rounded-br-xl z-20`}
      ></div>

      {/* this line hides the excess tail of the main line. consider it as a child swallows his parent's tail */}
      <div
        className={`absolute border-background border-l-4  -right-[31px] top-0 h-full z-10`}
      ></div>
    </>
  );
};

export default ShowRepliesThread;
