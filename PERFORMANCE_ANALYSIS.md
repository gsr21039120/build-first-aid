# Performance Analysis Report

## Executive Summary

This analysis identified **25+ performance anti-patterns** across the codebase, categorized into three main areas:
1. **Data Fetching Issues** - N+1 patterns, sequential queries, missing pagination
2. **React Re-render Issues** - Missing memoization, context problems
3. **Algorithm Efficiency Issues** - O(n²) patterns, unnecessary iterations

**Most Critical Issues:**
- Unmemoized AuthContext causing app-wide re-renders
- Sequential Supabase queries that should be parallelized
- O(n²) Array.find() lookups in render loops
- Missing pagination on data fetches

---

## 1. Data Fetching Issues

### 1.1 Sequential Queries (Should Be Parallelized)

**File:** `src/pages/Music.tsx` (Lines 79-107)

```typescript
// ISSUE: Sequential fetches - second query waits for first
useEffect(() => {
  async function fetchData() {
    // First query
    const { data: allArtists } = await supabase
      .from('fanfuel_artistas')
      .select('id, nome, imagem_url, popularidade, verified')
      .eq('status', 'ativo');

    // Second query - waits unnecessarily
    const { data: musicData } = await supabase
      .from('fanfuel_musicas')
      .select('*')
      .eq('status', 'ativo')
      .order('popularidade', { ascending: false });
  }
}, []);
```

**Fix:** Use `Promise.all()` to parallelize:
```typescript
const [artistsResult, musicResult] = await Promise.all([
  supabase.from('fanfuel_artistas').select('...').eq('status', 'ativo'),
  supabase.from('fanfuel_musicas').select('...').eq('status', 'ativo')
]);
```

---

### 1.2 Missing Pagination

**Files:**
- `src/pages/Catalogs.tsx` (Lines 10-17)
- `src/pages/Releases.tsx` (Lines 39-51)

```typescript
// ISSUE: No limit, fetches entire table
const { data } = await supabase.from('catalog_tokens').select('*');
```

**Fix:** Add pagination:
```typescript
const { data } = await supabase
  .from('catalog_tokens')
  .select('*')
  .range(offset, offset + pageSize - 1);
```

---

### 1.3 Client-Side Filtering of Large Datasets

**File:** `src/pages/Music.tsx` (Lines 115-137)

```typescript
// ISSUE: Filtering entire dataset client-side
const filteredMusicas = musicas.filter((m) => {
  if (selectedGenre && m.genero !== selectedGenre) return false;
  if (selectedYear) { /* date comparison on every item */ }
  if (selectedType && m.tipo_lancamento !== selectedType) return false;
  return true;
});
```

**Fix:** Apply filters server-side:
```typescript
let query = supabase.from('fanfuel_musicas').select('*');
if (selectedGenre) query = query.eq('genero', selectedGenre);
if (selectedType) query = query.eq('tipo_lancamento', selectedType);
```

---

### 1.4 Overfetching with Nested Joins

**File:** `src/pages/Portfolio.tsx` (Lines 16-27)

```typescript
// ISSUE: Fetches all columns from all related tables
const { data } = await supabase
  .from('user_holdings')
  .select('*, music_tokens(*, artists(*)), catalog_tokens(*)');
```

**Fix:** Select only needed columns:
```typescript
const { data } = await supabase
  .from('user_holdings')
  .select('id, quantity, purchase_price, music_tokens(id, title, cover_url), catalog_tokens(id, name)');
```

---

### 1.5 Featured Artists Over-fetching

**File:** `src/pages/Music.tsx` (Lines 88-94)

```typescript
// ISSUE: Fetches ALL artists, sorts client-side, takes top 10
setFeaturedArtists(allArtists
  .sort((a, b) => (b.popularidade || 0) - (a.popularidade || 0))
  .slice(0, 10));
```

**Fix:** Let the database do the work:
```typescript
const { data: featuredArtists } = await supabase
  .from('fanfuel_artistas')
  .select('id, nome, imagem_url, popularidade, verified')
  .eq('status', 'ativo')
  .order('popularidade', { ascending: false })
  .limit(10);
```

---

## 2. React Re-render Issues

### 2.1 CRITICAL: Unmemoized Context Value

**File:** `src/hooks/useAuth.tsx` (Line 96)

```typescript
// ISSUE: New object created on every render, causes ALL consumers to re-render
return (
  <AuthContext.Provider value={{ user, session, profile, loading, signIn, signUp, signOut, refreshProfile }}>
    {children}
  </AuthContext.Provider>
);
```

**Fix:** Memoize the context value:
```typescript
const contextValue = useMemo(() => ({
  user, session, profile, loading, signIn, signUp, signOut, refreshProfile
}), [user, session, profile, loading]);

return (
  <AuthContext.Provider value={contextValue}>
    {children}
  </AuthContext.Provider>
);
```

**Impact:** This affects every component using `useAuth()` - Header, BuyModal, Portfolio, Index, etc.

---

### 2.2 Missing useMemo for Expensive Computations

**File:** `src/pages/Music.tsx` (Lines 115-137)

```typescript
// ISSUE: Recalculated on every render
const filteredMusicas = musicas.filter(...);
const hotMusicas = filteredMusicas.filter(m => m.popularidade >= 70);
const trendingMusicas = filteredMusicas.filter(m => m.is_lancamento);
const newMusicas = filteredMusicas.filter(...);
```

**Fix:**
```typescript
const { filteredMusicas, hotMusicas, trendingMusicas, newMusicas } = useMemo(() => {
  const filtered = musicas.filter(...);
  return {
    filteredMusicas: filtered,
    hotMusicas: filtered.filter(m => m.popularidade >= 70),
    trendingMusicas: filtered.filter(m => m.is_lancamento),
    newMusicas: filtered.filter(...)
  };
}, [musicas, selectedGenre, selectedYear, selectedType]);
```

**Other affected files:**
- `src/pages/Index.tsx` (Lines 71-80) - stats object calculation
- `src/pages/Portfolio.tsx` (Line 32) - totalValue reduce
- `src/components/layout/MegaMenu.tsx` (Lines 33-44) - organizeIntoColumns

---

### 2.3 Missing useCallback for Handler Functions

**File:** `src/pages/Music.tsx` (Lines 139-147)

```typescript
// ISSUE: New function instances on every render
const handleBuy = (musica: FanFuelMusica) => {
  setSelectedMusica(musica);
  setBuyModalOpen(true);
};

const handleBet = (musica: FanFuelMusica) => {
  setSelectedMusica(musica);
  setBetModalOpen(true);
};
```

**Fix:**
```typescript
const handleBuy = useCallback((musica: FanFuelMusica) => {
  setSelectedMusica(musica);
  setBuyModalOpen(true);
}, []);

const handleBet = useCallback((musica: FanFuelMusica) => {
  setSelectedMusica(musica);
  setBetModalOpen(true);
}, []);
```

**Other affected files:**
- `src/components/layout/Header.tsx` (Lines 50-53) - isActive function
- `src/components/layout/CategoryNav.tsx` (Line 9) - isActive function
- `src/pages/Index.tsx` (Lines 281-287) - inline callbacks in map

---

### 2.4 Missing React.memo on Components

**File:** `src/pages/Music.tsx`

```typescript
// ISSUE: MusicGrid and MusicCard not memoized
function MusicGrid({ musicas, onBuy, onBet, loading, artistsMap }: MusicGridProps) { ... }
function MusicCard({ musica, onBuy, onBet, artistsMap }: MusicCardProps) { ... }
```

**Fix:**
```typescript
const MusicCard = React.memo(function MusicCard({ ... }: MusicCardProps) { ... });
const MusicGrid = React.memo(function MusicGrid({ ... }: MusicGridProps) { ... });
```

---

### 2.5 Inline Object Creation in JSX

**File:** `src/pages/Music.tsx` (Lines 312-335)

```typescript
// ISSUE: New object created on every render, even when modal closed
<BuyModal
  market={selectedMusica ? {
    id: selectedMusica.id,
    title: selectedMusica.nome,
    // ... more properties
  } as any : null}
/>
```

**Fix:** Memoize the derived object:
```typescript
const buyModalMarket = useMemo(() => {
  if (!selectedMusica) return null;
  return {
    id: selectedMusica.id,
    title: selectedMusica.nome,
    // ...
  };
}, [selectedMusica]);
```

---

## 3. Algorithm Efficiency Issues

### 3.1 O(n²) Array.find() in Render Loops

**Files:**
- `src/pages/Sports.tsx` (Line 117)
- `src/pages/Cinema.tsx` (Line 120)
- `src/pages/Literature.tsx` (Line 122)

```typescript
// ISSUE: find() called for every item in the map
{items.map(item => (
  <Badge>{CATEGORIES.find(c => c.id === item.category)?.name}</Badge>
))}
```

**Fix:** Create a Map for O(1) lookups:
```typescript
const categoryMap = useMemo(() =>
  new Map(CATEGORIES.map(c => [c.id, c.name])),
[]);

// In render:
<Badge>{categoryMap.get(item.category)}</Badge>
```

---

### 3.2 Multiple Array Iterations

**File:** `src/pages/Music.tsx` (Lines 131-137)

```typescript
// ISSUE: 3 separate filter operations = 3 array traversals
const hotMusicas = filteredMusicas.filter(m => m.popularidade >= 70);
const trendingMusicas = filteredMusicas.filter(m => m.is_lancamento);
const newMusicas = filteredMusicas.filter(m => new Date(m.created_at) > sevenDaysAgo);
```

**Fix:** Single-pass categorization:
```typescript
const { hot, trending, new: newItems } = useMemo(() => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 30);

  return filteredMusicas.reduce((acc, m) => {
    if (m.popularidade >= 70) acc.hot.push(m);
    if (m.is_lancamento) acc.trending.push(m);
    if (new Date(m.created_at) > sevenDaysAgo) acc.new.push(m);
    return acc;
  }, { hot: [], trending: [], new: [] });
}, [filteredMusicas]);
```

---

### 3.3 Sorting Entire Array for Top-N

**File:** `src/pages/Podcasts.tsx` (Line 103)

```typescript
// ISSUE: O(n log n) sort just to get top 3
const topCreators = mockPodcasts.sort((a, b) => b.tokenPrice - a.tokenPrice).slice(0, 3);
```

**Fix:** For small N, use simple selection:
```typescript
const topCreators = useMemo(() => {
  const top = [];
  for (const podcast of mockPodcasts) {
    if (top.length < 3 || podcast.tokenPrice > top[top.length - 1].tokenPrice) {
      top.push(podcast);
      top.sort((a, b) => b.tokenPrice - a.tokenPrice);
      if (top.length > 3) top.pop();
    }
  }
  return top;
}, [mockPodcasts]);
```

---

### 3.4 Multiple Reduce Operations

**File:** `src/pages/Index.tsx` (Lines 74-75)

```typescript
// ISSUE: Two separate reduce operations traverse array twice
totalInvestors: markets.reduce((acc, m) => acc + m.holders_count, 0) + 5420,
totalVolume: markets.reduce((acc, m) => acc + m.total_volume, 0) + 2500000,
```

**Fix:** Single-pass reduce:
```typescript
const stats = useMemo(() => {
  const { investors, volume } = markets.reduce(
    (acc, m) => ({
      investors: acc.investors + m.holders_count,
      volume: acc.volume + m.total_volume
    }),
    { investors: 0, volume: 0 }
  );
  return {
    totalInvestors: investors + 5420,
    totalVolume: volume + 2500000,
    // ...
  };
}, [markets]);
```

---

## Summary Table

| Category | Issue | Severity | Files Affected |
|----------|-------|----------|----------------|
| Data Fetching | Sequential queries | HIGH | Music.tsx |
| Data Fetching | Missing pagination | HIGH | Catalogs.tsx, Releases.tsx |
| Data Fetching | Client-side filtering | MEDIUM | Music.tsx |
| Data Fetching | Overfetching columns | MEDIUM | Portfolio.tsx |
| React | Unmemoized context | CRITICAL | useAuth.tsx (app-wide) |
| React | Missing useMemo | HIGH | Music.tsx, Index.tsx, Portfolio.tsx |
| React | Missing useCallback | HIGH | Music.tsx, Header.tsx, Index.tsx |
| React | Missing React.memo | MEDIUM | Music.tsx (MusicCard, MusicGrid) |
| React | Inline objects in JSX | MEDIUM | Music.tsx |
| Algorithm | O(n²) find() in loops | HIGH | Sports.tsx, Cinema.tsx, Literature.tsx |
| Algorithm | Multiple array iterations | MEDIUM | Music.tsx, Events.tsx |
| Algorithm | Sort for top-N | LOW | Podcasts.tsx |

---

## Recommended Priority Order

1. **Fix AuthContext memoization** - Highest impact, affects entire app
2. **Parallelize Supabase queries** - Easy win, immediate performance boost
3. **Add pagination** - Prevents scaling issues
4. **Replace Array.find() with Map** - O(n²) → O(n)
5. **Add useMemo/useCallback** - Prevents unnecessary re-renders
6. **Apply React.memo** - Optimizes component tree
7. **Consolidate array operations** - Minor optimization

---

## Additional Recommendations

1. **Enable React Query** - Already installed but unused. Would provide caching, deduplication, and automatic refetching.

2. **Implement virtualization** - For any lists that could grow large (use `react-virtual` or `react-window`).

3. **Add error boundaries** - Silent error catching in AdminImport.tsx should be replaced with proper error handling.

4. **Consider server-side filtering** - Move complex filtering logic to Supabase queries rather than client-side.

5. **Enable TypeScript strict mode** - Currently disabled, which could hide potential issues.
