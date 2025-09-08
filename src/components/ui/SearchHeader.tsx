'use client';

import { useState } from 'react';
import { BiSearchAlt2 } from 'react-icons/bi';
import SearchBar from '../SearchBar';

const SearchHeader = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false);

  return (
    <div
      className={`${isSearchExpanded ? 'absolute index-50 inset-0 pt-2' : 'pt-1'}`}
    >
      <button
        onClick={() => setIsSearchExpanded(true)}
        className={`group ${isSearchExpanded ? 'hidden' : ''}`}
      >
        <BiSearchAlt2
          className="dark:text-gray-300 text-gray-700 mx-2 xs:max-w-6 group-hover:text-primary-500 duration-300 transition-colors cursor-pointer"
          size={25}
        />
      </button>
      {isSearchExpanded && (
        <SearchBar closeSearchBar={() => setIsSearchExpanded(false)} />
      )}
    </div>
  );
};

export default SearchHeader;
