import { FaRegUser } from 'react-icons/fa';
import HeaderIconButton from '../buttons/HeaderIconButton';

const GuestAvatar = () => {
  return (
    <HeaderIconButton>
      <FaRegUser size={21} />
    </HeaderIconButton>
  );
};

export default GuestAvatar;
