import Spinner from '@/components/ui/loading/Spinner';

const loading = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Spinner />
    </div>
  );
};

export default loading;
