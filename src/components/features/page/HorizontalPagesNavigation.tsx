import { useReader } from '@/context/ReaderProvider.context';

const HorizontalPagesNavigation = () => {
  const { isFirstPage, isLastPage, pageSlugs, goToNextPage, goToPreviousPage } =
    useReader();

  return (
    <>
      {!(isLastPage && !pageSlugs.nextSlug) && (
        <button
          onClick={goToNextPage}
          className="absolute h-full w-1/2 z-[100] top-0 right-0
      "
        ></button>
      )}
      {!(isFirstPage && !pageSlugs.prevSlug) && (
        <button
          onClick={goToPreviousPage}
          className="absolute h-full w-1/2 z-[100] top-0 left-0
      "
        ></button>
      )}
    </>
  );
};

export default HorizontalPagesNavigation;
