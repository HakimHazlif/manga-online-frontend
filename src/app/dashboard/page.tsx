import ContentGrowth from '@/features/dashboard/components/ContentGrowth';
import DashboardWelcome from '@/features/dashboard/components/DashboardWelcome';
import MangaStatusBreakdown from '@/features/dashboard/components/MangaStatusBreakdown';
import RecentChapters from '@/features/dashboard/components/RecentChapters';
import StatsOverview from '@/features/dashboard/components/StatsOverview';
import TopManga from '@/features/dashboard/components/TopManga';

const DashboardPage = () => (
  <div className="space-y-4 sm:space-y-5">
    <DashboardWelcome />
    <StatsOverview />
    <ContentGrowth />

    <div className="grid items-start gap-4 sm:gap-5 xl:grid-cols-2">
      <TopManga />
      <MangaStatusBreakdown />
      <RecentChapters />
      {/* Add <RecentPosts /> */}
    </div>
  </div>
);

export default DashboardPage;
