'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GitMerge,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type {
  ContributionItem,
  ContributionsResponse,
} from '@/lib/github-contributions';
import './LeetCodeCard.css';
import './OpenSourceContributions.css';

const GITHUB_USERNAME = 'yogesh201sits';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const PREVIEW_LIMIT = 3;
const PAGE_SIZE_OPTIONS = [5, 10, 20] as const;

type SortOrder = 'newest' | 'oldest';

interface OpenSourceContributionsProps {
  mode?: 'preview' | 'full';
}

const BG_BULBS = [
  { x: '8%', y: '18%', size: 150, core: 'rgba(255, 240, 195, 0.34)', mid: 'rgba(255, 210, 120, 0.16)', blur: 18, dur: '5.2s', delay: '0.2s' },
  { x: '28%', y: '12%', size: 110, core: 'rgba(255, 224, 165, 0.28)', mid: 'rgba(252, 138, 125, 0.12)', blur: 16, dur: '4.6s', delay: '1.1s' },
  { x: '52%', y: '22%', size: 170, core: 'rgba(255, 232, 175, 0.24)', mid: 'rgba(255, 196, 98, 0.11)', blur: 24, dur: '6.0s', delay: '1.8s' },
  { x: '78%', y: '14%', size: 135, core: 'rgba(255, 200, 175, 0.3)', mid: 'rgba(252, 138, 125, 0.15)', blur: 18, dur: '5.0s', delay: '0.6s' },
  { x: '94%', y: '34%', size: 160, core: 'rgba(255, 238, 185, 0.32)', mid: 'rgba(255, 208, 118, 0.14)', blur: 20, dur: '5.6s', delay: '2.2s' },
  { x: '14%', y: '74%', size: 155, core: 'rgba(255, 192, 168, 0.28)', mid: 'rgba(252, 138, 125, 0.14)', blur: 20, dur: '5.4s', delay: '1.5s' },
  { x: '42%', y: '84%', size: 125, core: 'rgba(255, 236, 180, 0.26)', mid: 'rgba(255, 205, 115, 0.12)', blur: 18, dur: '4.9s', delay: '0.8s' },
  { x: '69%', y: '78%', size: 145, core: 'rgba(255, 224, 155, 0.28)', mid: 'rgba(252, 138, 125, 0.13)', blur: 20, dur: '5.8s', delay: '2.5s' },
  { x: '90%', y: '82%', size: 120, core: 'rgba(255, 240, 195, 0.3)', mid: 'rgba(255, 210, 120, 0.14)', blur: 16, dur: '4.7s', delay: '1.3s' },
];

function BackgroundBulbs() {
  return (
    <div className="lc-bg-bulbs" aria-hidden="true">
      {BG_BULBS.map((bulb, idx) => (
        <span
          key={idx}
          className="lc-bg-bulb"
          style={
            {
              left: bulb.x,
              top: bulb.y,
              width: `${bulb.size}px`,
              height: `${bulb.size}px`,
              background: `radial-gradient(circle, ${bulb.core} 0%, ${bulb.mid} 42%, rgba(255, 200, 120, 0) 72%)`,
              filter: `blur(${bulb.blur}px)`,
              '--bulb-dur': bulb.dur,
              '--bulb-delay': bulb.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

function formatMergeDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function OrgAvatar({
  src,
  name,
  size = 18,
  active = false,
}: {
  src: string;
  name: string;
  size?: number;
  active?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className={`inline-flex shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-semibold uppercase ${
          active
            ? 'bg-[#171717]/15 text-[#171717]'
            : 'bg-white/15 text-[#f5f2ed]'
        }`}
      >
        {name.slice(0, 1)}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      unoptimized
      onError={() => setFailed(true)}
      className="shrink-0 rounded-full border border-white/15 bg-white object-cover"
    />
  );
}

function ChangesMetric({
  additions,
  deletions,
}: {
  additions: number;
  deletions: number;
}) {
  return (
    <span className="oss-changes inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tabular-nums">
      <span className="oss-add">+{formatNumber(additions)}</span>
      <span className="oss-del">−{formatNumber(deletions)}</span>
    </span>
  );
}

function MergedBadge() {
  return (
    <Badge
      variant="outline"
      className="oss-merged-badge h-6 gap-1 px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em]"
    >
      <GitMerge aria-hidden="true" className="oss-merged-icon h-3 w-3" />
      <span>Merged</span>
    </Badge>
  );
}

function DesktopSkeletonRows({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <TableRow key={idx} className="border-white/10 hover:bg-transparent">
          <TableCell className="px-5 py-4">
            <div className="flex flex-col gap-1.5">
              <div className="lc-skeleton h-4 w-64 max-w-full" />
              <div className="lc-skeleton h-3 w-14" />
            </div>
          </TableCell>
          <TableCell className="px-4 py-4">
            <div className="lc-skeleton h-4 w-32" />
          </TableCell>
          <TableCell className="px-4 py-4">
            <div className="flex items-center gap-2">
              <div className="lc-skeleton h-[18px] w-[18px] rounded-full" />
              <div className="lc-skeleton h-4 w-24" />
            </div>
          </TableCell>
          <TableCell className="px-4 py-4">
            <div className="lc-skeleton h-6 w-20 rounded-full" />
          </TableCell>
          <TableCell className="px-4 py-4">
            <div className="lc-skeleton h-4 w-24" />
          </TableCell>
          <TableCell className="px-5 py-4 text-right">
            <div className="lc-skeleton ml-auto h-4 w-20" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}

function MobileSkeletonCards({ count }: { count: number }) {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-white/12 bg-black/30 p-4 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="lc-skeleton h-3.5 w-20" />
            <div className="lc-skeleton h-5 w-16 rounded-full" />
          </div>
          <div className="lc-skeleton mt-2.5 h-4 w-4/5" />
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
            <div className="lc-skeleton h-3.5 w-28" />
            <div className="lc-skeleton h-3.5 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MobileContributionCard({ item }: { item: ContributionItem }) {
  return (
    <article className="rounded-xl border border-white/12 bg-black/35 p-4 backdrop-blur-md transition-colors hover:bg-white/[0.06]">
      <div className="flex items-center justify-between gap-3">
        <a
          href={item.organizationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-[#f5f2ed]/80 hover:text-white"
        >
          <OrgAvatar
            src={item.organizationAvatarUrl}
            name={item.organization}
            size={16}
          />
          <span className="truncate">{item.organization}</span>
        </a>
        <MergedBadge />
      </div>

      <h4 className="mt-2.5 text-sm font-medium leading-snug tracking-[-0.015em] text-white">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/pr inline items-baseline hover:text-[#fc8a7d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
        >
          <span>{item.title}</span>{' '}
          <span className="font-mono text-[11px] font-normal text-[#f5f2ed]/50 group-hover/pr:text-[#fc8a7d]/80">
            #{item.number}
          </span>
        </a>
      </h4>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <a
          href={item.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#f5f2ed]/70 hover:text-[#fc8a7d]"
        >
          <span className="truncate">{item.repository}</span>
          <ArrowUpRight aria-hidden="true" className="h-3 w-3 shrink-0" />
        </a>

        <div className="flex items-center gap-3">
          <span
            title={item.mergedAt}
            className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#f5f2ed]/55"
          >
            {formatMergeDate(item.mergedAt)}
          </span>
          <ChangesMetric
            additions={item.additions}
            deletions={item.deletions}
          />
        </div>
      </div>
    </article>
  );
}

export default function OpenSourceContributions({
  mode = 'preview',
}: OpenSourceContributionsProps) {
  const isPreview = mode === 'preview';

  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [selectedOrg, setSelectedOrg] = useState<string>('all');
  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(isPreview ? PREVIEW_LIMIT : 10);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [retryCount, setRetryCount] = useState<number>(0);

  useEffect(() => {
    if (isPreview) return;

    const timer = window.setTimeout(() => {
      setDebouncedSearch((prev) => {
        const next = searchInput.trim();
        if (prev !== next) {
          setPage(1);
        }
        return next;
      });
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isPreview, searchInput]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      org: isPreview ? 'all' : selectedOrg,
      sort: isPreview ? 'newest' : sortOrder,
      page: isPreview ? '1' : String(page),
      pageSize: isPreview ? String(PREVIEW_LIMIT) : String(pageSize),
    });

    if (!isPreview && debouncedSearch) {
      params.set('q', debouncedSearch);
    }

    async function load() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `/api/github/contributions?${params.toString()}`,
          { signal: controller.signal }
        );

        const body = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            body?.error || 'Unable to load GitHub contributions right now.'
          );
        }

        if (!controller.signal.aborted) {
          setData(body as ContributionsResponse);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load GitHub contributions right now.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => controller.abort();
  }, [isPreview, selectedOrg, debouncedSearch, sortOrder, page, pageSize, retryCount]);

  const handleSelectOrg = useCallback((orgLogin: string) => {
    setSelectedOrg(orgLogin);
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedOrg('all');
    setSearchInput('');
    setDebouncedSearch('');
    setSortOrder('newest');
    setPage(1);
  }, []);

  const handleRetry = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  const isInitialLoading = loading && !data;
  const hasActiveFilters =
    !isPreview && (selectedOrg !== 'all' || debouncedSearch.length > 0);
  const totalMergedPrs = data?.stats.totalMergedPrs ?? 0;
  const organizations = data?.organizations ?? [];
  const items = data?.items ?? [];
  const pagination = data?.pagination;
  const effectivePageSize = isPreview ? PREVIEW_LIMIT : pageSize;
  const rangeStart =
    pagination && pagination.totalItems > 0
      ? (pagination.page - 1) * pagination.pageSize + 1
      : 0;
  const rangeEnd =
    pagination && pagination.totalItems > 0
      ? Math.min(pagination.page * pagination.pageSize, pagination.totalItems)
      : 0;

  return (
    <section
      id="open-source-contributions"
      aria-labelledby="oss-contributions-heading"
      className="lc-card"
    >
      <BackgroundBulbs />
      <div className="lc-decoration lc-decoration-top" />
      <div className="lc-decoration lc-decoration-bottom" />

      <div className="relative z-[1]">
        {/* Brand header row matching LeetCodeCard */}
        <div className="lc-header">
          <div className="lc-brand">
            <div className="lc-logo" aria-hidden="true">
              <GitHubIcon className="h-4 w-4 text-[#f5f2ed]" />
            </div>
            <span>Open Source</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={data?.profile.url ?? GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#0f0f0f]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f5f2ed]/85 backdrop-blur-md transition-colors hover:border-[#fc8a7d]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d]"
            >
              <GitHubIcon className="h-3 w-3 text-[#fc8a7d]" />
              <span>@{data?.profile.username ?? GITHUB_USERNAME}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>

        {/* Title & supporting description */}
        {isPreview ? (
          <div className="mt-5">
            <h3
              id="oss-contributions-heading"
              className="text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]"
            >
              Open Source Contributions
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#f5f2ed]/72">
              Contributing to open-source projects and collaborating with developer communities.
            </p>
          </div>
        ) : (
          <h2 id="oss-contributions-heading" className="sr-only">
            Open Source Contributions
          </h2>
        )}

        <div className="lc-divider" />

        {/* Full-page controls: Dynamic organization filter tabs + search / sort / page size */}
        {!isPreview && (
          <>
            <div
              role="tablist"
              aria-label="Filter contributions by organization"
              className="flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-white/12 bg-black/35 p-1.5 backdrop-blur-md"
            >
              {isInitialLoading ? (
                <>
                  <div className="lc-skeleton h-8 w-20 shrink-0 rounded-xl" />
                  <div className="lc-skeleton h-8 w-32 shrink-0 rounded-xl" />
                  <div className="lc-skeleton h-8 w-28 shrink-0 rounded-xl" />
                  <div className="lc-skeleton h-8 w-24 shrink-0 rounded-xl" />
                </>
              ) : (
                <>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedOrg === 'all'}
                    onClick={() => handleSelectOrg('all')}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] ${
                      selectedOrg === 'all'
                        ? 'border-[#f5f2ed] bg-[#f5f2ed] text-[#171717]'
                        : 'border-transparent bg-transparent text-[#f5f2ed]/75 hover:border-white/15 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>All</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        selectedOrg === 'all'
                          ? 'bg-[#171717]/12 text-[#171717]'
                          : 'bg-white/10 text-[#fc8a7d]'
                      }`}
                    >
                      {totalMergedPrs}
                    </span>
                  </button>

                  {organizations.map((org) => {
                    const isActive =
                      selectedOrg.toLowerCase() === org.login.toLowerCase();
                    return (
                      <button
                        key={org.login}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectOrg(org.login)}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] ${
                          isActive
                            ? 'border-[#f5f2ed] bg-[#f5f2ed] text-[#171717]'
                            : 'border-transparent bg-transparent text-[#f5f2ed]/75 hover:border-white/15 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <OrgAvatar
                          src={org.avatarUrl}
                          name={org.name}
                          size={16}
                          active={isActive}
                        />
                        <span>{org.name}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                            isActive
                              ? 'bg-[#171717]/12 text-[#171717]'
                              : 'bg-white/10 text-[#fc8a7d]'
                          }`}
                        >
                          {org.mergedPrCount}
                        </span>
                      </button>
                    );
                  })}
                </>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="oss-search-wrap">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#f5f2ed]/45"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search PR..."
                  aria-label="Search pull requests by title or repository"
                  className="oss-search-input"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput('')}
                    aria-label="Clear search"
                    className="absolute right-1.5 top-1/2 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#f5f2ed]/55 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="oss-toolbar-select">
                  <ArrowUpDown aria-hidden="true" className="h-3 w-3 text-[#fc8a7d]" />
                  <select
                    value={sortOrder}
                    onChange={(event) => {
                      setSortOrder(event.target.value as SortOrder);
                      setPage(1);
                    }}
                    aria-label="Sort pull requests"
                    className="cursor-pointer bg-transparent font-mono text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed] focus:outline-none"
                  >
                    <option value="newest" className="bg-[#171717] text-[#f5f2ed]">
                      Newest first
                    </option>
                    <option value="oldest" className="bg-[#171717] text-[#f5f2ed]">
                      Oldest first
                    </option>
                  </select>
                </label>

                <label className="oss-toolbar-select">
                  <span className="sr-only">Rows per page</span>
                  <select
                    value={pageSize}
                    onChange={(event) => {
                      setPageSize(Number(event.target.value));
                      setPage(1);
                    }}
                    aria-label="Rows per page"
                    className="cursor-pointer bg-transparent font-mono text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed] focus:outline-none"
                  >
                    {PAGE_SIZE_OPTIONS.map((size) => (
                      <option
                        key={size}
                        value={size}
                        className="bg-[#171717] text-[#f5f2ed]"
                      >
                        {size} / page
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </>
        )}

        {/* Inline error banner when refresh fails but previous data exists */}
        {error && data && (
          <div
            role="alert"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#fc8a7d]/35 bg-[#fc8a7d]/12 px-4 py-2.5 text-xs text-[#ffd2ca]"
          >
            <span className="inline-flex items-center gap-2">
              <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-[#fc8a7d]" />
              <span>{error}</span>
            </span>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f5f2ed] transition-colors hover:border-[#fc8a7d] hover:text-white"
            >
              <RefreshCw aria-hidden="true" className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* Table / Mobile Cards / Empty / Error */}
        <div className={isPreview ? '' : 'mt-5'}>
          {error && !data ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-black/35 px-6 py-12 text-center backdrop-blur-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#fc8a7d]/35 bg-[#fc8a7d]/15 text-[#fc8a7d]">
                <AlertCircle aria-hidden="true" className="h-5 w-5" />
              </span>
              <h4 className="mt-4 text-base font-semibold tracking-[-0.02em] text-white">
                Unable to load contributions
              </h4>
              <p className="mt-1.5 max-w-md text-sm text-[#f5f2ed]/70">
                {error}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f5f2ed] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#171717] transition-colors hover:bg-[#fc8a7d]"
                >
                  <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f5f2ed] transition-colors hover:border-[#fc8a7d] hover:text-white"
                >
                  <span>Visit GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop structured table */}
              <div className="oss-table hidden overflow-hidden rounded-2xl border border-white/12 bg-black/30 backdrop-blur-md md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/12 bg-white/[0.04] hover:bg-white/[0.04]">
                      <TableHead className="h-11 px-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        PR
                      </TableHead>
                      <TableHead className="h-11 px-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        Repository
                      </TableHead>
                      <TableHead className="h-11 px-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        Organization
                      </TableHead>
                      <TableHead className="h-11 px-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        Status
                      </TableHead>
                      <TableHead className="h-11 px-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        Merged On
                      </TableHead>
                      <TableHead className="h-11 px-5 text-right font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#f5f2ed]/58">
                        Changes
                      </TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {loading ? (
                      <DesktopSkeletonRows count={effectivePageSize} />
                    ) : items.length === 0 ? (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={6} className="px-6 py-12 text-center">
                          <p className="text-sm font-medium text-[#f5f2ed]/85">
                            No contributions found.
                          </p>
                          <p className="mt-1 text-xs text-[#f5f2ed]/55">
                            {hasActiveFilters
                              ? 'Try adjusting your organization tab or search query.'
                              : 'No external merged organization pull requests are available yet.'}
                          </p>
                          {hasActiveFilters && (
                            <button
                              type="button"
                              onClick={handleClearFilters}
                              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f5f2ed] transition-colors hover:border-[#fc8a7d] hover:text-white"
                            >
                              Clear filters
                            </button>
                          )}
                        </TableCell>
                      </TableRow>
                    ) : (
                      items.map((item) => (
                        <TableRow
                          key={item.id}
                          className="border-white/10 transition-colors hover:bg-white/[0.06]"
                        >
                          <TableCell className="max-w-[360px] whitespace-normal px-5 py-4 align-middle">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/pr inline-flex flex-col gap-0.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
                            >
                              <span className="oss-pr-title text-[14px] font-medium leading-snug tracking-[-0.015em] text-white transition-colors group-hover/pr:text-[#fc8a7d]">
                                {item.title}
                              </span>
                              <span className="oss-pr-number inline-flex items-center gap-1 font-mono text-[11px] text-[#f5f2ed]/50 group-hover/pr:text-[#fc8a7d]/85">
                                <span>#{item.number}</span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-3 w-3 opacity-0 transition-opacity group-hover/pr:opacity-100"
                                />
                              </span>
                            </a>
                          </TableCell>

                          <TableCell className="px-4 py-4 align-middle">
                            <a
                              href={item.repositoryUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="oss-repo group/repo inline-flex items-center gap-1 font-mono text-[12px] text-[#f5f2ed]/80 transition-colors hover:text-[#fc8a7d]"
                            >
                              <span>{item.repository}</span>
                              <ArrowUpRight
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0 opacity-60 transition-transform group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5"
                              />
                            </a>
                          </TableCell>

                          <TableCell className="px-4 py-4 align-middle">
                            <a
                              href={item.organizationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="oss-org inline-flex items-center gap-2 text-[13px] font-medium text-[#f5f2ed]/85 transition-colors hover:text-white"
                            >
                              <OrgAvatar
                                src={item.organizationAvatarUrl}
                                name={item.organization}
                                size={20}
                              />
                              <span>{item.organization}</span>
                            </a>
                          </TableCell>

                          <TableCell className="px-4 py-4 align-middle">
                            <MergedBadge />
                          </TableCell>

                          <TableCell className="px-4 py-4 align-middle">
                            <span
                              title={item.mergedAt}
                              className="oss-date font-mono text-[12px] text-[#f5f2ed]/70 tabular-nums"
                            >
                              {formatMergeDate(item.mergedAt)}
                            </span>
                          </TableCell>

                          <TableCell className="px-5 py-4 text-right align-middle">
                            <ChangesMetric
                              additions={item.additions}
                              deletions={item.deletions}
                            />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile compact PR cards */}
              <div className="md:hidden">
                {loading ? (
                  <MobileSkeletonCards count={Math.min(effectivePageSize, 5)} />
                ) : items.length === 0 ? (
                  <div className="rounded-xl border border-white/12 bg-black/30 px-5 py-10 text-center backdrop-blur-md">
                    <p className="text-sm font-medium text-[#f5f2ed]/85">
                      No contributions found.
                    </p>
                    <p className="mt-1 text-xs text-[#f5f2ed]/55">
                      {hasActiveFilters
                        ? 'Try adjusting your organization tab or search query.'
                        : 'No external merged organization pull requests are available yet.'}
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f5f2ed]"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    {items.map((item) => (
                      <MobileContributionCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer: Preview link to /open-source OR Full pagination */}
        {isPreview ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/14 pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5f2ed]/58 tabular-nums">
              {totalMergedPrs > 0
                ? `Showing ${items.length} of ${totalMergedPrs} merged ${totalMergedPrs === 1 ? 'PR' : 'PRs'}`
                : 'Live from GitHub'}
            </span>

            <Link
              href="/open-source"
              className="group inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#f5f2ed] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#171717] transition-colors duration-150 hover:border-[#fc8a7d] hover:bg-[#fc8a7d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
            >
              <span>
                {totalMergedPrs > PREVIEW_LIMIT
                  ? `View All Contributions (${totalMergedPrs})`
                  : 'Explore Contributions'}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        ) : (
          pagination &&
          pagination.totalItems > 0 && (
            <div className="mt-6 flex flex-col gap-3 border-t border-white/14 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#f5f2ed]/60 tabular-nums">
                Showing {rangeStart}–{rangeEnd} of {pagination.totalItems}{' '}
                {pagination.totalItems === 1 ? 'PR' : 'PRs'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={loading || !pagination.hasPreviousPage}
                  aria-label="Previous page"
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-black/40 px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed]/85 backdrop-blur-md transition-colors hover:border-[#fc8a7d] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>

                <span className="px-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f5f2ed]/65 tabular-nums">
                  Page {pagination.page} / {pagination.totalPages}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setPage((current) =>
                      Math.min(pagination.totalPages, current + 1)
                    )
                  }
                  disabled={loading || !pagination.hasNextPage}
                  aria-label="Next page"
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-black/40 px-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#f5f2ed]/85 backdrop-blur-md transition-colors hover:border-[#fc8a7d] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <span>Next</span>
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
