'use client';

import { URL_API } from '@/constants/url';
import { useClickOutside } from '@/hooks/useClickOutside';
import { Manga } from '@/types/manga';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { IoMdSearch } from 'react-icons/io';
import { IoClose } from 'react-icons/io5';
import SearchItem from './SearchItem';
import Spinner from '@/components/ui/Spinner';

const SearchBar = ({ closeSearchBar }: { closeSearchBar: () => void }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [results, setResults] = useState<Manga[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isDropResultsDown, setIsDropResultsDown] = useState<boolean>(false);

  const searchbarRef = useRef<HTMLInputElement | null>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setSearchQuery(e.target.value);
  }

  function closeDropDown() {
    setIsDropResultsDown(false);
  }

  useClickOutside([searchbarRef], closeDropDown);

  useEffect(() => {
    const fetchResults = async () => {
      console.log(searchQuery);
      try {
        setIsLoading(true);
        const res = await fetch(`${URL_API}/manga?search=${searchQuery}`, {
          method: 'GET',
          headers: {
            accept: 'application/json',
          },
        });

        const data = await res.json();

        setResults(data.data);
      } catch (error) {
        console.error('خطأ في جلب نتائج البحث', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (searchQuery.length > 1) {
      fetchResults();
      setIsDropResultsDown(true);
    }
  }, [searchQuery]);

  return (
    <div
      id="search"
      className={`relative flex items-center bg-light-mode dark:bg-dark-mode text-slate-600 dark:text-slate-200  rounded-3xl p-1 w-full ring-2 ring-primary-500`}
      ref={searchbarRef}
    >
      <IoMdSearch className="mx-2 xs:max-w-6" size={22} />

      <label htmlFor="search-input" className="hidden">
        Search
      </label>
      <input
        type="text"
        id="search-input"
        name="search"
        placeholder="ابحث عن المانجا المفضلة لديك..."
        className="border-none py-1 pl-1 pr-2 flex-1 rounded-r-3xl rounded-l-3xl outline-none placeholder-slate-600 dark:placeholder-slate-200 dark:text-white text-black text-sm"
        value={searchQuery}
        onChange={handleChange}
      />

      <button className="group" onClick={closeSearchBar}>
        <IoClose
          className=" group-hover:text-primary-500 mx-2 xs:max-w-6 duration-300 transition-colors cursor-pointer"
          size={22}
        />
      </button>

      {isDropResultsDown && (
        <ul className="absolute w-full h-[300px] mt-1 top-full left-0 bg-seconday-200 rounded-lg flex flex-col z-20 overflow-y-scroll overflow-x-hidden scrollbar-hide direction-ltr">
          {!isLoading ? (
            results.map((result) => (
              <SearchItem
                key={result.id}
                title={result.name}
                id={result.id}
                slug={result.slug}
              />
            ))
          ) : (
            <Spinner />
          )}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
