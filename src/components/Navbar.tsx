import Link from 'next/link';

const navigations = [
  {
    id: 'm1',
    label: 'الرئيسية',
    link: '/',
  },
  {
    id: 'm2',
    label: 'قائمة المانجا',
    link: '/manga-list',
  },
  {
    id: 'm3',
    label: 'أحدث الفصول',
    link: '/latest-release',
  },
  {
    id: 'm4',
    label: 'أخبار',
    link: '/latest-news',
  },
];

const Navbar = () => {
  return (
    <nav className="text-subtext-color w-full">
      <ul className="flex justify-between items-center max-md:hidden whitespace-nowrap gap-2">
        {navigations.map((nav) => (
          <li
            key={nav.id}
            className="text-xs px-0 py-0 w-full h-full cursor-pointer duration-300 transition hover:text-black dark:hover:text-white group dark:text-gray-300 text-gray-700 flex flex-col justify-between items-center"
          >
            <Link href={nav.link} className="py-5 lg:px-4 px-2">
              {nav.label}
            </Link>
            <div className="w-full h-0.5 bg-primary-500 scale-0 group-hover:scale-100 duration-700 transition-transform transform"></div>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
