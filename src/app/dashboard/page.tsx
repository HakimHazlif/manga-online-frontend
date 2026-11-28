import Heading from '@/components/ui/headings/Heading';
import Surface from '@/components/ui/containers/Surface';
import { LuBookOpen, LuFilePlus2, LuImages } from 'react-icons/lu';

const overviewItems = [
  { title: 'إضافة مانجا', description: 'إضافة عنوان جديد إلى مكتبة الموقع.', Icon: LuBookOpen },
  { title: 'إضافة فصل', description: 'إدارة الفصول وربطها بالمانجا.', Icon: LuFilePlus2 },
  { title: 'إدارة الصفحات', description: 'رفع صفحات الفصول وترتيبها.', Icon: LuImages },
];

const DashboardPage = () => (
  <div>
    <p className="mb-2 text-sm text-color-3">إدارة المحتوى</p>
    <Heading.FirstLevel className="mb-2 mt-0 text-2xl sm:text-3xl">
      مرحباً بك في لوحة التحكم
    </Heading.FirstLevel>
    <p className="mb-8 max-w-2xl text-color-2">
      من هنا ستتمكن من إدارة المانجا والفصول وصفحات القراءة.
    </p>

    <Heading.SecondLevel className="mb-4 mt-0 text-xl">
      اختصارات الإدارة
    </Heading.SecondLevel>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {overviewItems.map(({ title, description, Icon }) => (
        <Surface
          key={title}
          role="article"
          width="w-full"
          background="bg-surface-2"
          shadow="shadow-sm"
          padding="p-5"
          className="text-color-1"
        >
          <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary-500/15 text-primary-500">
            <Icon size={22} aria-hidden="true" />
          </div>
          <h3 className="mb-2 text-lg font-bold">{title}</h3>
          <p className="m-0 text-sm leading-6 text-color-2">{description}</p>
          <span className="mt-4 inline-block text-xs text-color-3">قريباً</span>
        </Surface>
      ))}
    </div>
  </div>
);

export default DashboardPage;
