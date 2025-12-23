import { useReader } from '@/context/ReaderProvider.context';

const HorizontalPagesNavigation = () => {
  const { readerState, goToNextPage, goToPreviousPage } = useReader();
  const { isLastPage, isFirstPage, pageSlugs } = readerState;
  const { nextSlug, prevSlug } = pageSlugs;

  return (
    <>
      {!(isLastPage && !nextSlug) && (
        <button
          onClick={goToNextPage}
          className="absolute h-full w-1/3 z-[100] top-0 right-0 bg-amber-400
      "
        ></button>
      )}
      {!(isFirstPage && !prevSlug) && (
        <button
          onClick={goToPreviousPage}
          className="absolute h-full w-1/3 z-[100] top-0 left-0 bg-green-700
      "
        ></button>
      )}
    </>
  );
};

export default HorizontalPagesNavigation;
