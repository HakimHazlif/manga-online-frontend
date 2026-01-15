'use client';

import { useState } from 'react';
import { BiSearchAlt2 } from 'react-icons/bi';
import SearchBar from './SearchBar';

const SearchHeader = () => {
  const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false);

  return (
    <div
      className={`${isSearchExpanded ? 'w-full flex justify-end md:px-0 px-4 md:py-0 py-2.5 absolute left-0 base:top-2 md:-top-5 top-0 md:bg-transparent bg-background' : ''}`}
    >
      <button
        onClick={() => setIsSearchExpanded(true)}
        className={`group ${isSearchExpanded ? 'hidden' : ''}`}
      >
        <BiSearchAlt2
          className="text-color-3 md:mx-2 mx-0 group-hover:text-primary-500 duration-300 transition-colors cursor-pointer"
          size={25}
        />
      </button>
      {isSearchExpanded && (
        <SearchBar
          onSearchReduced={() => {
            setIsSearchExpanded(false);
          }}
        />
      )}
    </div>
  );
};

export default SearchHeader;
