import Link from 'next/link';

const navigations = [
  {
    id: 'm1',
    label: 'الرئيسية',
    link: '/',
  },
  {
    id: 'm2',
    label: 'المانجا',
    link: '/manga-list',
  },
  {
    id: 'm3',
    label: 'الفصول',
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
      <ul className="flex justify-between items-center max-md:hidden whitespace-nowrap">
        {navigations.map((nav) => (
          <li
            key={nav.id}
            className="lg:px-6 px-3 py-[21px] w-full h-full group-in cursor-pointer duration-300 transition-colors relative hover:text-gray-400"
          >
            <Link href={nav.link} className="text-sm">
              {nav.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
