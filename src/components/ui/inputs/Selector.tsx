import { useClickOutside } from '@/hooks/useClickOutside';
import { BookmarkStatus } from '@/types/bookmark.type';
import { Dispatch, SetStateAction, useRef, useState } from 'react';
import { IoMdArrowDropdown } from 'react-icons/io';

const Selector = <T extends string | number | BookmarkStatus>({
  title,
  selectedValue,
  setSelectedValue,
  options,
  hideLabel = false,
}: {
  title: string;
  selectedValue: T;
  setSelectedValue: Dispatch<SetStateAction<T>>;
  options: {
    label: string | number;
    value: T;
  }[];
  hideLabel?: boolean;
}) => {
  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  const popupRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  function handleCloseSelector() {
    setIsSelectorOpen(false);
  }

  useClickOutside([popupRef, buttonRef], handleCloseSelector);

  return (
    <div className="mb-4">
      <label
        className={`${hideLabel ? 'hidden' : 'block'} text-base font-medium mb-2`}
      >
        {title}
      </label>

      <div className="relative">
        <button
          ref={buttonRef}
          className="text-white bg-surface-3 w-full px-2 py-2 rounded-md font-medium flex items-center justify-between gap-3 cursor-pointer text-nowrap"
          onClick={(e) => {
            e.stopPropagation();
            setIsSelectorOpen((prev) => !prev);
          }}
        >
          <span>{options.find((op) => op.value === selectedValue)?.label}</span>
          <IoMdArrowDropdown />
        </button>

        {isSelectorOpen && (
          <div ref={popupRef}>
            <ul className="absolute w-full z-20 top-full right-0 mt-2 bg-surface-3 shadow-lg rounded-lg min-w-28 overflow-auto scrollbar-custom max-h-[300px]">
              {options.map((op) => (
                <li
                  key={op.label}
                  className="px-4 py-2 hover:bg-surface-hover cursor-pointer text-white"
                  onClick={() => {
                    setSelectedValue(op.value);
                    handleCloseSelector();
                  }}
                >
                  {op.label}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Selector;
