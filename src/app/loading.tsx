import Spinner from '@/components/ui/Spinner';

const loading = () => {
  return (
    <div className="w-full flex justify-center">
      <Spinner />
    </div>
  );
};

export default loading;
