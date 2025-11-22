'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import CircularButton from './CircularButton';

const SortButton = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const itemsOrder: string = searchParams.get('sortOrder') ?? 'DESC';

  const handleOrderChange = (order: 'ASC' | 'DESC') => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sortOrder', order);
    router.push(`?${params.toString()}`);
  };

  return (
    <>
      {itemsOrder === 'ASC' ? (
        <CircularButton onClick={() => handleOrderChange('DESC')}>
          <FaSortAmountDown size={23} />
        </CircularButton>
      ) : (
        <CircularButton onClick={() => handleOrderChange('ASC')}>
          <FaSortAmountUp size={23} />
        </CircularButton>
      )}
    </>
  );
};

export default SortButton;
