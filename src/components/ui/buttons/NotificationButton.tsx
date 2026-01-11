import { FaRegBell } from 'react-icons/fa';

const NotificationButton = () => {
  return (
    <button className="h-9 w-9 flex justify-center items-center hover:bg-surface-1/50 rounded-md duration-300 transition-colors cursor-pointer">
      <FaRegBell size={20} className="dark:text-white text-black" />
    </button>
  );
};

export default NotificationButton;
