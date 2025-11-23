import PageImage from './PageImage';
import { useReader } from '@/context/ReaderProvider.context';

const PagesGrid = () => {
  const { pages } = useReader();
  return (
    <section className="grid grid-flow-row w-full relative">
      {pages?.map((page) => (
        <PageImage key={page.id} page={page} />
      ))}
    </section>
  );
};

export default PagesGrid;
