import { useEffect, useState } from 'react';
import { getDeals, getStores } from '../api/cheapshark';
import GameCard from '../components/GameCard';
import type { Deal, Store } from '../types';


export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const [search, setSearch] = useState('');
  const [storeID, setStoreID] = useState('');
  const [sortBy, setSortBy] = useState('Deal Rating');


  useEffect(() => {
    getStores()
      .then((s) => setStores(s.filter((st) => st.isActive === 1)))
      .catch(() => {});
  }, []);

  
  useEffect(() => {
    setLoading(true);
    setError('');
    const id = setTimeout(() => {
      getDeals({ title: search, storeID, sortBy, pageSize: 30 })
        .then(setDeals)
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }, 350);
    return () => clearTimeout(id);
  }, [search, storeID, sortBy]);

  return (
    <div className="container">
      <h1>Browse Games</h1>

      <div className="toolbar">
        <div className="field">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Search by title…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="store">Store</label>
          <select
            id="store"
            value={storeID}
            onChange={(e) => setStoreID(e.target.value)}
          >
            <option value="">All stores</option>
            {stores.map((s) => (
              <option key={s.storeID} value={s.storeID}>
                {s.storeName}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="Deal Rating">Deal Rating</option>
            <option value="Savings">Savings</option>
            <option value="Price">Price</option>
            <option value="Title">Title</option>
          </select>
        </div>
      </div>

      {loading && <p className="loading">Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && deals.length === 0 && (
        <p className="empty">No games found. Try a different search.</p>
      )}

      <div className="game-grid">
        {deals.map((deal) => (
          <GameCard key={deal.dealID} deal={deal} />
        ))}
      </div>
    </div>
  );
}
