import { FaSpinner } from 'react-icons/fa';
import { ImSpinner, ImSpinner9 } from 'react-icons/im';

const Spinner = ({ size = 80 }: { size?: number }) => {
  return (
    <div className="flex items-center justify-center">
      <ImSpinner9
        size={size}
        className="an-spin dark:text-primary-300 text-primary-500"
        role="status"
        aria-label="loading"
      />
    </div>
  );
};

export default Spinner;
