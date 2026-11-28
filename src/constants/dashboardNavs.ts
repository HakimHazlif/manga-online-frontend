import { IconType } from 'react-icons';
import { LuBookOpen, LuLayoutDashboard, LuUsers } from 'react-icons/lu';
import { MdOutlineMenuBook } from 'react-icons/md';

export type DashboardPage = {
  label: string;
  href: string;
  Icon: IconType;
  available: boolean;
  permission: string;
};

export const dashboardNavs: DashboardPage[] = [
  {
    label: 'نظرة عامة',
    href: '/dashboard',
    Icon: LuLayoutDashboard,
    available: true,
    permission: 'view_dashboard',
  },
  {
    label: 'المانجا',
    href: '/dashboard/manga',
    Icon: LuBookOpen,
    available: false,
    permission: 'manage_manga',
  },
  {
    label: 'الفصول',
    href: '/dashboard/chapters',
    Icon: MdOutlineMenuBook,
    available: false,
    permission: 'manage_chapters',
  },
  {
    label: 'الصفحات',
    href: '/dashboard/pages',
    Icon: MdOutlineMenuBook,
    available: false,
    permission: 'manage_pages',
  },
  {
    label: 'المستخدمون',
    href: '/dashboard/users',
    Icon: LuUsers,
    available: false,
    permission: 'manage_users',
  },
];
