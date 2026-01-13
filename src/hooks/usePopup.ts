import { useState } from 'react';
import { useAppSelector } from './globalState.hook';
import { isLoggedIn } from '@/store/slices/user.slice';
import toast from 'react-hot-toast';

export function usePopup({
  checkIsLoggedUser = false,
}: {
  checkIsLoggedUser?: boolean;
} = {}): {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
} {
  const isLoggedUser = useAppSelector(isLoggedIn);

  const [isOpen, setIsOpen] = useState<boolean>(false);

  function onClose() {
    setIsOpen(false);
  }

  function onToggle() {
    if (checkIsLoggedUser && !isLoggedUser) {
      toast.error('أنت غير مسجل الدخول بعد');
    }

    setIsOpen((prev) => !prev);
  }

  return { isOpen, onClose, onToggle };
}
