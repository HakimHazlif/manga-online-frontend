import { PageTypes } from '@/types/chapter';
import PageImage from './PageImage';

const PagesGrid = ({ pages }: { pages: PageTypes[] }) => {
  return (
    <section className="grid grid-flow-row w-full relative">
      {pages?.map((page) => (
        <PageImage key={page.id} page={page} />
      ))}
    </section>
  );
};

export default PagesGrid;
