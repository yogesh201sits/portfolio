export const GITHUB_USERNAME = 'yogesh201sits';
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const GITHUB_API_BASE = 'https://api.github.com';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const OWNER_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const SEARCH_PER_PAGE = 100;
const SEARCH_MAX_RESULTS = 1000;
const PR_DETAIL_BATCH_SIZE = 4;
const MAX_PR_DETAIL_CACHE_SIZE = 2000;
const REQUEST_TIMEOUT_MS = 12_000;

export interface ContributionItem {
  id: string;
  title: string;
  number: number;
  url: string;
  repository: string;
  repositoryName: string;
  repositoryUrl: string;
  organization: string;
  organizationLogin: string;
  organizationUrl: string;
  organizationAvatarUrl: string;
  status: 'merged';
  mergedAt: string;
  additions: number;
  deletions: number;
  changedFiles: number;
}

export interface ContributionRepositorySummary {
  name: string;
  fullName: string;
  url: string;
  mergedPrCount: number;
}

export interface ContributionOrganization {
  login: string;
  name: string;
  url: string;
  avatarUrl: string;
  mergedPrCount: number;
  repositoryCount: number;
  repositories: ContributionRepositorySummary[];
}

export interface ContributionStats {
  totalMergedPrs: number;
  totalOrganizations: number;
  totalRepositories: number;
  totalAdditions: number;
  totalDeletions: number;
}

export interface ContributionSnapshot {
  profile: {
    username: string;
    url: string;
  };
  updatedAt: string;
  stats: ContributionStats;
  organizations: ContributionOrganization[];
  items: ContributionItem[];
}

export interface ContributionsQueryOptions {
  org?: string | null;
  search?: string | null;
  sort?: string | null;
  page?: string | number | null;
  pageSize?: string | number | null;
}

export interface ContributionsResponse {
  profile: {
    username: string;
    url: string;
  };
  updatedAt: string;
  stale: boolean;
  stats: ContributionStats;
  organizations: ContributionOrganization[];
  items: ContributionItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

interface GitHubSearchIssueItem {
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  created_at: string;
  pull_request?: {
    url?: string;
    html_url?: string;
    merged_at?: string | null;
  };
}

interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubSearchIssueItem[];
}

interface GitHubUserResponse {
  login: string;
  name: string | null;
  type: string;
  avatar_url: string;
  html_url: string;
}

interface GitHubPullRequestResponse {
  number: number;
  title: string;
  html_url: string;
  merged: boolean;
  merged_at: string | null;
  additions: number;
  deletions: number;
  changed_files: number;
  base?: {
    repo?: {
      name: string;
      full_name: string;
      html_url: string;
      owner?: {
        login: string;
        type: string;
        avatar_url?: string;
        html_url?: string;
      };
    };
  };
}

interface CachedOwnerInfo {
  login: string;
  name: string;
  type: string;
  avatarUrl: string;
  url: string;
  fetchedAt: number;
}

interface CachedPullRequestDetail {
  number: number;
  title: string;
  url: string;
  merged: boolean;
  mergedAt: string | null;
  additions: number;
  deletions: number;
  changedFiles: number;
  repositoryName: string;
  repositoryFullName: string;
  repositoryUrl: string;
  ownerLogin: string;
  ownerType: string;
  ownerAvatarUrl: string;
  ownerUrl: string;
}

interface DiscoveredPr {
  key: string;
  owner: string;
  repo: string;
  number: number;
  title: string;
  url: string;
  repositoryUrl: string;
  createdAt: string;
}

interface ContributionsCacheState {
  snapshot: ContributionSnapshot | null;
  fetchedAt: number;
  inFlight: Promise<ContributionSnapshot> | null;
  ownerCache: Map<string, CachedOwnerInfo>;
  prDetailCache: Map<string, CachedPullRequestDetail>;
}

const globalForGithubCache = globalThis as typeof globalThis & {
  __portfolioGithubContributionsCache?: ContributionsCacheState;
};

function getCacheState(): ContributionsCacheState {
  if (!globalForGithubCache.__portfolioGithubContributionsCache) {
    globalForGithubCache.__portfolioGithubContributionsCache = {
      snapshot: null,
      fetchedAt: 0,
      inFlight: null,
      ownerCache: new Map(),
      prDetailCache: new Map(),
    };
  }
  return globalForGithubCache.__portfolioGithubContributionsCache;
}

class GitHubApiError extends Error {
  status: number;
  rateLimited: boolean;

  constructor(message: string, status: number, rateLimited = false) {
    super(message);
    this.name = 'GitHubApiError';
    this.status = status;
    this.rateLimited = rateLimited;
  }
}

async function fetchGitHubJson<T>(url: string): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': `${GITHUB_USERNAME}-portfolio`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      const rateLimited =
        response.status === 429 ||
        (response.status === 403 && remaining === '0');
      throw new GitHubApiError(
        rateLimited
          ? 'GitHub API rate limit exceeded. Please try again later.'
          : `GitHub API request failed with status ${response.status}`,
        response.status,
        rateLimited
      );
    }

    return (await response.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

function parseRepositoryUrl(
  repositoryUrl: string
): { owner: string; repo: string; htmlUrl: string } | null {
  try {
    const parsed = new URL(repositoryUrl);
    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length < 3 || segments[0] !== 'repos') {
      return null;
    }
    const owner = segments[1];
    const repo = segments[2];
    return {
      owner,
      repo,
      htmlUrl: `https://github.com/${owner}/${repo}`,
    };
  } catch {
    return null;
  }
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function buildSearchUrl(query: string, page: number): string {
  const params = new URLSearchParams({
    q: query,
    sort: 'created',
    order: 'desc',
    per_page: String(SEARCH_PER_PAGE),
    page: String(page),
  });
  return `${GITHUB_API_BASE}/search/issues?${params.toString()}`;
}

async function fetchSearchRange(
  startDate: string | null,
  endDate: string | null,
  collected: Map<string, DiscoveredPr>
): Promise<void> {
  const qualifiers = [
    `author:${GITHUB_USERNAME}`,
    'type:pr',
    'is:merged',
    'is:public',
    `-user:${GITHUB_USERNAME}`,
  ];

  if (startDate && endDate) {
    qualifiers.push(`created:${startDate}..${endDate}`);
  }

  const query = qualifiers.join(' ');
  const firstPage = await fetchGitHubJson<GitHubSearchResponse>(
    buildSearchUrl(query, 1)
  );

  // GitHub Search caps results at 1,000 per query; split by created date range if exceeded.
  if (firstPage.total_count > SEARCH_MAX_RESULTS) {
    const rangeStart = startDate
      ? new Date(`${startDate}T00:00:00Z`)
      : new Date('2008-01-01T00:00:00Z');
    const rangeEnd = endDate ? new Date(`${endDate}T00:00:00Z`) : new Date();
    const diffDays = Math.floor(
      (rangeEnd.getTime() - rangeStart.getTime()) / (24 * 60 * 60 * 1000)
    );

    if (diffDays >= 1) {
      const midMs = Math.floor(
        (rangeStart.getTime() + rangeEnd.getTime()) / 2
      );
      const midDate = new Date(midMs);
      const nextDay = new Date(midDate.getTime() + 24 * 60 * 60 * 1000);

      await fetchSearchRange(toIsoDate(rangeStart), toIsoDate(midDate), collected);
      if (nextDay.getTime() <= rangeEnd.getTime()) {
        await fetchSearchRange(toIsoDate(nextDay), toIsoDate(rangeEnd), collected);
      }
      return;
    }
  }

  const addItems = (items: GitHubSearchIssueItem[]) => {
    for (const item of items) {
      const repoInfo = parseRepositoryUrl(item.repository_url);
      if (!repoInfo) continue;

      if (repoInfo.owner.toLowerCase() === GITHUB_USERNAME.toLowerCase()) {
        continue;
      }

      const key = `${repoInfo.owner.toLowerCase()}/${repoInfo.repo.toLowerCase()}#${item.number}`;
      if (collected.has(key)) continue;

      collected.set(key, {
        key,
        owner: repoInfo.owner,
        repo: repoInfo.repo,
        number: item.number,
        title: item.title,
        url: item.pull_request?.html_url ?? item.html_url,
        repositoryUrl: repoInfo.htmlUrl,
        createdAt: item.created_at,
      });
    }
  };

  addItems(firstPage.items);

  const maxResults = Math.min(firstPage.total_count, SEARCH_MAX_RESULTS);
  const totalPages = Math.ceil(maxResults / SEARCH_PER_PAGE);

  for (let page = 2; page <= totalPages; page++) {
    const pageResult = await fetchGitHubJson<GitHubSearchResponse>(
      buildSearchUrl(query, page)
    );
    addItems(pageResult.items);
  }
}

async function discoverMergedExternalPrs(): Promise<DiscoveredPr[]> {
  const collected = new Map<string, DiscoveredPr>();
  await fetchSearchRange(null, null, collected);
  return Array.from(collected.values());
}

async function getOwnerInfo(
  login: string,
  cache: ContributionsCacheState
): Promise<CachedOwnerInfo | null> {
  const cacheKey = login.toLowerCase();
  const cached = cache.ownerCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < OWNER_CACHE_TTL_MS) {
    return cached;
  }

  try {
    const user = await fetchGitHubJson<GitHubUserResponse>(
      `${GITHUB_API_BASE}/users/${encodeURIComponent(login)}`
    );
    const info: CachedOwnerInfo = {
      login: user.login,
      name: user.name?.trim() || user.login,
      type: user.type,
      avatarUrl: user.avatar_url,
      url: user.html_url,
      fetchedAt: Date.now(),
    };
    cache.ownerCache.set(cacheKey, info);
    return info;
  } catch (error) {
    if (error instanceof GitHubApiError && error.status === 404) {
      return null;
    }
    if (cached) {
      return cached;
    }
    throw error;
  }
}

async function getPullRequestDetail(
  pr: DiscoveredPr,
  cache: ContributionsCacheState
): Promise<CachedPullRequestDetail | null> {
  const cached = cache.prDetailCache.get(pr.key);
  if (cached) {
    return cached;
  }

  try {
    const detail = await fetchGitHubJson<GitHubPullRequestResponse>(
      `${GITHUB_API_BASE}/repos/${encodeURIComponent(pr.owner)}/${encodeURIComponent(pr.repo)}/pulls/${pr.number}`
    );

    const repo = detail.base?.repo;
    const owner = repo?.owner;

    const record: CachedPullRequestDetail = {
      number: detail.number,
      title: detail.title,
      url: detail.html_url || pr.url,
      merged: Boolean(detail.merged && detail.merged_at),
      mergedAt: detail.merged_at,
      additions: detail.additions ?? 0,
      deletions: detail.deletions ?? 0,
      changedFiles: detail.changed_files ?? 0,
      repositoryName: repo?.name ?? pr.repo,
      repositoryFullName: repo?.full_name ?? `${pr.owner}/${pr.repo}`,
      repositoryUrl: repo?.html_url ?? pr.repositoryUrl,
      ownerLogin: owner?.login ?? pr.owner,
      ownerType: owner?.type ?? '',
      ownerAvatarUrl: owner?.avatar_url ?? '',
      ownerUrl: owner?.html_url ?? `https://github.com/${owner?.login ?? pr.owner}`,
    };

    if (record.merged) {
      if (cache.prDetailCache.size >= MAX_PR_DETAIL_CACHE_SIZE) {
        const oldestKey = cache.prDetailCache.keys().next().value;
        if (oldestKey) cache.prDetailCache.delete(oldestKey);
      }
      cache.prDetailCache.set(pr.key, record);
    }

    return record;
  } catch (error) {
    if (error instanceof GitHubApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

async function mapInBatches<T, R>(
  items: T[],
  batchSize: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map(worker));
    results.push(...batchResults);
  }
  return results;
}

async function fetchFreshSnapshot(
  cache: ContributionsCacheState
): Promise<ContributionSnapshot> {
  const discovered = await discoverMergedExternalPrs();

  // Check unique owners first so we do not spend Pull Request API quota on individual user repos.
  const uniqueOwners = Array.from(
    new Set(discovered.map((pr) => pr.owner.toLowerCase()))
  );

  const ownerInfos = await mapInBatches(uniqueOwners, PR_DETAIL_BATCH_SIZE, (owner) =>
    getOwnerInfo(owner, cache)
  );

  const ownerByLogin = new Map<string, CachedOwnerInfo>();
  for (const info of ownerInfos) {
    if (info) {
      ownerByLogin.set(info.login.toLowerCase(), info);
    }
  }

  const orgCandidatePrs = discovered.filter((pr) => {
    const owner = ownerByLogin.get(pr.owner.toLowerCase());
    return owner?.type === 'Organization';
  });

  const details = await mapInBatches(
    orgCandidatePrs,
    PR_DETAIL_BATCH_SIZE,
    async (pr) => {
      const detail = await getPullRequestDetail(pr, cache);
      return { discovered: pr, detail };
    }
  );

  const dedupedItems = new Map<string, ContributionItem>();

  for (const entry of details) {
    const { discovered: pr, detail } = entry;
    if (!detail || !detail.merged || !detail.mergedAt) continue;

    // Re-verify owner type and self-exclusion against the canonical PR repository owner.
    if (detail.ownerLogin.toLowerCase() === GITHUB_USERNAME.toLowerCase()) {
      continue;
    }

    let ownerInfo = ownerByLogin.get(detail.ownerLogin.toLowerCase());
    if (!ownerInfo) {
      const fetchedOwner = await getOwnerInfo(detail.ownerLogin, cache);
      if (fetchedOwner) {
        ownerInfo = fetchedOwner;
        ownerByLogin.set(fetchedOwner.login.toLowerCase(), fetchedOwner);
      }
    }

    const effectiveType = detail.ownerType || ownerInfo?.type || '';
    if (effectiveType !== 'Organization') {
      continue;
    }

    const canonicalId = `${detail.repositoryFullName.toLowerCase()}#${detail.number}`;
    if (dedupedItems.has(canonicalId)) continue;

    dedupedItems.set(canonicalId, {
      id: canonicalId,
      title: pr.title || detail.title,
      number: detail.number,
      url: detail.url,
      repository: detail.repositoryFullName,
      repositoryName: detail.repositoryName,
      repositoryUrl: detail.repositoryUrl,
      organization: ownerInfo?.name || detail.ownerLogin,
      organizationLogin: ownerInfo?.login || detail.ownerLogin,
      organizationUrl: ownerInfo?.url || detail.ownerUrl,
      organizationAvatarUrl: ownerInfo?.avatarUrl || detail.ownerAvatarUrl,
      status: 'merged',
      mergedAt: detail.mergedAt,
      additions: detail.additions,
      deletions: detail.deletions,
      changedFiles: detail.changedFiles,
    });
  }

  const items = Array.from(dedupedItems.values()).sort((a, b) => {
    const diff =
      new Date(b.mergedAt).getTime() - new Date(a.mergedAt).getTime();
    return diff !== 0 ? diff : b.number - a.number;
  });

  // Group contributions dynamically by organization and repository.
  const orgMap = new Map<
    string,
    {
      login: string;
      name: string;
      url: string;
      avatarUrl: string;
      mergedPrCount: number;
      repos: Map<string, ContributionRepositorySummary>;
    }
  >();

  const uniqueRepositories = new Set<string>();
  let totalAdditions = 0;
  let totalDeletions = 0;

  for (const item of items) {
    const orgKey = item.organizationLogin.toLowerCase();
    const repoKey = item.repository.toLowerCase();

    uniqueRepositories.add(repoKey);
    totalAdditions += item.additions;
    totalDeletions += item.deletions;

    let orgGroup = orgMap.get(orgKey);
    if (!orgGroup) {
      orgGroup = {
        login: item.organizationLogin,
        name: item.organization,
        url: item.organizationUrl,
        avatarUrl: item.organizationAvatarUrl,
        mergedPrCount: 0,
        repos: new Map(),
      };
      orgMap.set(orgKey, orgGroup);
    }

    orgGroup.mergedPrCount += 1;

    const existingRepo = orgGroup.repos.get(repoKey);
    if (existingRepo) {
      existingRepo.mergedPrCount += 1;
    } else {
      orgGroup.repos.set(repoKey, {
        name: item.repositoryName,
        fullName: item.repository,
        url: item.repositoryUrl,
        mergedPrCount: 1,
      });
    }
  }

  const organizations: ContributionOrganization[] = Array.from(orgMap.values())
    .map((org) => ({
      login: org.login,
      name: org.name,
      url: org.url,
      avatarUrl: org.avatarUrl,
      mergedPrCount: org.mergedPrCount,
      repositoryCount: org.repos.size,
      repositories: Array.from(org.repos.values()).sort(
        (a, b) =>
          b.mergedPrCount - a.mergedPrCount ||
          a.fullName.localeCompare(b.fullName)
      ),
    }))
    .sort(
      (a, b) =>
        b.mergedPrCount - a.mergedPrCount || a.name.localeCompare(b.name)
    );

  return {
    profile: {
      username: GITHUB_USERNAME,
      url: GITHUB_PROFILE_URL,
    },
    updatedAt: new Date().toISOString(),
    stats: {
      totalMergedPrs: items.length,
      totalOrganizations: organizations.length,
      totalRepositories: uniqueRepositories.size,
      totalAdditions,
      totalDeletions,
    },
    organizations,
    items,
  };
}

export async function getContributionsSnapshot(): Promise<{
  snapshot: ContributionSnapshot;
  stale: boolean;
}> {
  const cache = getCacheState();
  const isFresh =
    cache.snapshot !== null && Date.now() - cache.fetchedAt < CACHE_TTL_MS;

  if (isFresh && cache.snapshot) {
    return { snapshot: cache.snapshot, stale: false };
  }

  if (!cache.inFlight) {
    cache.inFlight = fetchFreshSnapshot(cache)
      .then((snapshot) => {
        cache.snapshot = snapshot;
        cache.fetchedAt = Date.now();
        return snapshot;
      })
      .finally(() => {
        cache.inFlight = null;
      });
  }

  try {
    const snapshot = await cache.inFlight;
    return { snapshot, stale: false };
  } catch (error) {
    // Keep the last successful snapshot available if GitHub is temporarily unavailable.
    if (cache.snapshot) {
      return { snapshot: cache.snapshot, stale: true };
    }
    throw error;
  }
}

export function queryContributions(
  snapshot: ContributionSnapshot,
  stale: boolean,
  options: ContributionsQueryOptions
): ContributionsResponse {
  const orgFilter = options.org?.trim().toLowerCase() ?? '';
  const searchQuery = options.search?.trim().toLowerCase() ?? '';
  const sortOrder = options.sort === 'oldest' ? 'oldest' : 'newest';

  const parsedPageSize = Number(options.pageSize);
  const pageSize =
    Number.isFinite(parsedPageSize) && parsedPageSize > 0
      ? Math.min(Math.floor(parsedPageSize), 50)
      : 10;

  let filtered = snapshot.items;

  if (orgFilter && orgFilter !== 'all') {
    filtered = filtered.filter(
      (item) =>
        item.organizationLogin.toLowerCase() === orgFilter ||
        item.organization.toLowerCase() === orgFilter
    );
  }

  if (searchQuery) {
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(searchQuery) ||
        item.repository.toLowerCase().includes(searchQuery) ||
        item.organization.toLowerCase().includes(searchQuery) ||
        `#${item.number}`.includes(searchQuery)
    );
  }

  const sorted = [...filtered].sort((a, b) => {
    const timeA = new Date(a.mergedAt).getTime();
    const timeB = new Date(b.mergedAt).getTime();
    if (sortOrder === 'oldest') {
      return timeA !== timeB ? timeA - timeB : a.number - b.number;
    }
    return timeA !== timeB ? timeB - timeA : b.number - a.number;
  });

  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const parsedPage = Number(options.page);
  const requestedPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1;
  const page = Math.min(requestedPage, totalPages);

  const startIndex = (page - 1) * pageSize;
  const items = sorted.slice(startIndex, startIndex + pageSize);

  return {
    profile: snapshot.profile,
    updatedAt: snapshot.updatedAt,
    stale,
    stats: snapshot.stats,
    organizations: snapshot.organizations,
    items,
    pagination: {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}
