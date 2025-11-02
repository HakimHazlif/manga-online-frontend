'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';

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
        <button
          onClick={() => handleOrderChange('DESC')}
          className="p-2 rounded-full hover:bg-surface-hover cursor-pointer"
        >
          <FaSortAmountDown size={23} />
        </button>
      ) : (
        <button
          onClick={() => handleOrderChange('ASC')}
          className="p-2 rounded-full hover:bg-surface-hover cursor-pointer"
        >
          <FaSortAmountUp size={23} />
        </button>
      )}
    </>
  );
};

export default SortButton;
