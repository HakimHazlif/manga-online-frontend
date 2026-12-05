'use client';

import Spinner from '@/components/ui/loading/Spinner';
import DashboardPanel from '@/features/dashboard/components/dashboardPanel';
import PanelMessage from '@/features/dashboard/components/PanelMessage';
import { FormEvent, useState } from 'react';
import { LuFlame, LuFlameKindling, LuPlus, LuSearch } from 'react-icons/lu';
import { useHotManga } from '../hooks/useHotManga';
import { Manga } from '../types/manga';
import { useMangaSearchResults } from '../hooks/useMangaSearchResults';
import { useHotMangaToggle } from '../hooks/useHotMangaToggle';

type HotRowProps = {
  manga: Manga;
  isHot: boolean;
  isPending: boolean;
  onToggle: () => void;
};

const HotRow = ({ manga, isHot, isPending, onToggle }: HotRowProps) => {
  const Icon = isHot ? LuFlameKindling : LuPlus;
  const label = isHot ? 'إزالة' : 'إضافة';

  return (
    <li className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface-hover">
      <span className="min-w-0 flex-1 truncate font-semibold">
        <bdi>{manga.name}</bdi>
      </span>
      <button
        type="button"
        onClick={onToggle}
        disabled={isPending}
        aria-label={`${label} ${manga.name} ${isHot ? 'من' : 'إلى'} الساخنة`}
        className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary-400 disabled:cursor-wait ${isHot ? 'bg-surface-2 hover:bg-surface-3' : 'bg-primary-500 text-white hover:bg-primary-600'}`}
      >
        {isPending ? (
          <Spinner size={16} color="" />
        ) : (
          <Icon aria-hidden="true" />
        )}
        {label}
      </button>
    </li>
  );
};

const HotMangaManager = () => {
  const [query, setQuery] = useState('');
  const hot = useHotManga();
  const search = useMangaSearchResults(query);
  const toggle = useHotMangaToggle();

  const hotManga = hot.data ?? [];
  const hotIds = new Set(hotManga.map(({ id }) => id));
  const results = search.data?.data ?? [];

  const isRowPending = (id: string) =>
    toggle.isPending && toggle.variables?.id === id;

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get('q');
    setQuery(typeof value === 'string' ? value.trim() : '');
  };

  const renderResults = () => {
    if (query.length < 2) return null;
    if (search.isLoading) return <Spinner size={28} />;
    if (search.isError)
      return (
        <PanelMessage
          message="تعذر البحث عن المانجا"
          onRetry={() => search.refetch()}
        />
      );
    if (results.length === 0) return <PanelMessage message="لا توجد نتائج" />;

    return (
      <ul className="space-y-1" aria-label="نتائج البحث">
        {results.map((manga) => (
          <HotRow
            key={manga.id}
            manga={manga}
            isHot={hotIds.has(manga.id)}
            isPending={isRowPending(manga.id)}
            onToggle={() =>
              toggle.mutate({ id: manga.id, hot: !hotIds.has(manga.id) })
            }
          />
        ))}
      </ul>
    );
  };

  return (
    <div className="grid items-start gap-4 sm:gap-5 xl:grid-cols-2">
      <DashboardPanel
        title="المانجا الساخنة"
        description="العناوين المميزة حالياً"
        Icon={LuFlame}
        isLoading={hot.isLoading}
        isError={hot.isError}
        isEmpty={hotManga.length === 0}
        onRetry={() => hot.refetch()}
      >
        <ul className="space-y-1">
          {hotManga.map((manga) => (
            <HotRow
              key={manga.id}
              manga={manga}
              isHot
              isPending={isRowPending(manga.id)}
              onToggle={() => toggle.mutate({ id: manga.id, hot: false })}
            />
          ))}
        </ul>
      </DashboardPanel>

      <section className="min-w-0 rounded-2xl border border-color-6/20 bg-surface-1 p-4 shadow-md sm:p-5">
        <h2 className="mb-4 text-lg font-bold">إضافة مانجا إلى الساخنة</h2>

        <form role="search" onSubmit={handleSearch} className="mb-4 flex gap-2">
          <label htmlFor="hot-manga-search" className="sr-only">
            ابحث عن مانجا
          </label>
          <input
            id="hot-manga-search"
            name="q"
            type="search"
            minLength={2}
            placeholder="ابحث باسم المانجا..."
            className="min-w-0 flex-1 rounded-lg border border-color-5 bg-surface-1 px-3 py-2 focus-visible:outline-2 focus-visible:outline-primary-400"
          />
          <button
            type="submit"
            aria-label="بحث"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary-500 text-white transition-colors hover:bg-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          >
            <LuSearch aria-hidden="true" />
          </button>
        </form>

        {renderResults()}
      </section>
    </div>
  );
};

export default HotMangaManager;
