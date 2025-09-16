'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const Pagination = ({
  totalPages,
  range = 5,
}: {
  totalPages: number;
  range?: number;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [rangeState, setRangeState] = useState(range);
  const currentPage = Number(searchParams.get('page')) ?? 1; // 9

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPage));
    router.push(`?${params.toString()}`);
  };

  function getPaginationNumbers(): (string | number)[] {
    const pages = []; // [1, ..., 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14 '...', 10]
    const leftSide = Math.max(2, currentPage - rangeState); // 4
    const rightSide = Math.min(totalPages - 1, currentPage + rangeState); // 14

    pages.push(1);

    if (leftSide > 2) pages.push('...');

    for (let i = leftSide; i <= rightSide; i++) {
      pages.push(i);
    }

    if (rightSide < totalPages - 1) pages.push('...');

    if (totalPages > 1) pages.push(totalPages);

    return pages;
  }

  useEffect(() => {
    function updateRange() {
      if (window.innerWidth <= 440) {
        setRangeState(0);
      } else if (window.innerWidth <= 560) {
        setRangeState(1);
      } else if (window.innerWidth < 640) {
        setRangeState(2);
      } else {
        setRangeState(range);
      }
    }

    updateRange();
    window.addEventListener('resize', updateRange);

    return () => window.removeEventListener('resize', updateRange);
  }, [range]);

  return (
    <div className="flex gap-2" data-testid="pagination">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 duration-200 transition-colors ${
          currentPage === 1 ? '' : 'hover:bg-orange-coral hover:text-gray-800'
        } bg-bluish-black  rounded`}
      >
        السابق
      </button>

      {getPaginationNumbers().map((page, index) =>
        page === '...' ? (
          <span key={index} className="px-3 py-1" data-testid="rest-pagination">
            ...
          </span>
        ) : (
          <button
            key={index}
            onClick={() => handlePageChange(Number(page))}
            className={`px-3 py-1 rounded duration-200 transition-colors ${
              page === currentPage
                ? 'bg-primary-500 text-gray-800'
                : 'bg-bluish-black hover:bg-primary-600 hover:text-gray-800'
            }`}
          >
            {page}
          </button>
        ),
      )}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 duration-200 transition-colors ${
          currentPage === totalPages
            ? ''
            : 'hover:bg-primary-600 hover:text-gray-800'
        } bg-bluish-black rounded`}
      >
        التالي
      </button>
    </div>
  );
};

export default Pagination;
