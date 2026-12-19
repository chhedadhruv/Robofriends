'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaRobot, FaPlus, FaHeart, FaArrowUp } from 'react-icons/fa';
import SearchBox from './SearchBox';
import RobotCard from './RobotCard';
import { useFavorites, useLocalStorage } from '@/lib/useLocalStorage';

const PAGE = 24;

export default function Gallery({ robots, addRobotUrl, robohash }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [sort, setSort] = useState('default');
  const [favOnly, setFavOnly] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [recents, setRecents] = useLocalStorage('recentSearches', []);
  const [showTop, setShowTop] = useState(false);
  const { favs, toggle, isFav } = useFavorites();

  // Seed from ?q= (also powers the WebSite SearchAction)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) { setSearch(q); setDebounced(q); }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 200);
    return () => clearTimeout(t);
  }, [search]);

  useEffect(() => setLimit(PAGE), [debounced, sort, favOnly]);

  // "/" focuses search; back-to-top visibility
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll); };
  }, []);

  const terms = useMemo(() => debounced.toLowerCase().split(/\s+/).filter(Boolean), [debounced]);

  const filtered = useMemo(() => {
    let list = robots.filter((r) => {
      if (favOnly && !favs.includes(r.id)) return false;
      const hay = `${r.name} ${r.email}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    if (sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'za') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [robots, terms, sort, favOnly, favs]);

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (q.length < 2) return [];
    const set = new Set();
    for (const r of robots) {
      if (r.name.toLowerCase().includes(q)) set.add(r.name);
      if (r.email.toLowerCase().includes(q)) set.add(r.email);
      if (set.size >= 5) break;
    }
    return [...set].slice(0, 5);
  }, [search, robots]);

  const commit = (text) => {
    const t = text.trim();
    if (t) setRecents((p) => [t, ...p.filter((s) => s !== t)].slice(0, 5));
  };

  const visible = filtered.slice(0, limit);
  const hasQuery = Boolean(debounced.trim());

  return (
    <div className="app-container">
      <header className="header-section">
        <h1 className="app-title"><FaRobot className="title-icon" aria-hidden="true" /> Robofriends</h1>
        <p className="app-subtitle">Meet your friendly neighborhood robots!</p>

        <div className="search-section">
          <SearchBox ref={inputRef} value={search} onChange={setSearch} onCommit={commit} suggestions={suggestions} recents={recents} />
          <div className="toolbar">
            <label className="select-label">
              <span className="visually-hidden">Sort robots</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
                <option value="default">Default order</option>
                <option value="az">Name A-Z</option>
                <option value="za">Name Z-A</option>
              </select>
            </label>
            <button type="button" className={`chip ${favOnly ? 'on' : ''}`} aria-pressed={favOnly} onClick={() => setFavOnly((v) => !v)}>
              <FaHeart aria-hidden="true" /> Favorites{favs.length ? ` (${favs.length})` : ''}
            </button>
            <a className="btn-primary" href={addRobotUrl} target="_blank" rel="noreferrer">
              <FaPlus aria-hidden="true" /> Add Robot<span className="visually-hidden"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="results-section">
        <p className="results-count" role="status" aria-live="polite">
          {robots.length > 0 && `${filtered.length} robot${filtered.length !== 1 ? 's' : ''}${hasQuery ? ` found for "${debounced}"` : favOnly ? ' in favorites' : ''}`}
        </p>

        {robots.length === 0 ? (
          <div className="state-box">
            <FaRobot className="state-icon" aria-hidden="true" />
            <h2>Oops! Something went wrong</h2>
            <p>We couldn&apos;t load the robots right now.</p>
            <button type="button" className="btn-primary" onClick={() => router.refresh()}>Try again</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="state-box">
            <FaRobot className="state-icon" aria-hidden="true" />
            <h2>No robots found</h2>
            <p>{favOnly && !hasQuery ? 'You have no favorites yet. Tap a heart to add one.' : 'Try different keywords or check your spelling.'}</p>
            <button type="button" className="btn-secondary" onClick={() => { setSearch(''); setFavOnly(false); }}>Clear filters</button>
          </div>
        ) : (
          <ul className="robots-grid">
            {visible.map((r, i) => (
              <RobotCard
                key={r.id}
                robot={r}
                src={`${robohash}/${encodeURIComponent(r.id)}?set=set${r.set}&size=300x300`}
                terms={terms}
                isFav={isFav(r.id)}
                onToggleFav={toggle}
                priority={i < 4}
              />
            ))}
          </ul>
        )}

        {filtered.length > limit && (
          <div className="load-more">
            <button type="button" className="btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>
              Load more ({filtered.length - limit} left)
            </button>
          </div>
        )}
      </main>

      {showTop && (
        <button type="button" className="back-to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <FaArrowUp aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
