import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDeals } from '../api/cheapshark';
import { useApp } from '../context/AppContext';
import GameCard from '../components/GameCard';
import type { Deal } from '../types';


export default function Home() {
  const { profile } = useApp();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDeals({ pageSize: 12, sortBy: 'Savings' })
      .then(setDeals)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container">
      <header className="hero">
       
        {profile ? (
          <>
            <h1>Welcome, {profile.name}! 👋</h1>
            <p>Here are today's hottest game deals just for you.</p>
          </>
        ) : (
          <>
            <h1>Welcome to GameHub</h1>
            <p>
              Discover the best game deals.{' '}
              <Link to="/profile">Create your profile</Link> to get a personal
              greeting.
            </p>
          </>
        )}
      </header>

      <h2>🔥 Top Discounts</h2>

      {loading && <p className="loading">Loading deals…</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="game-grid">
          {/* List rendering */}
          {deals.map((deal) => (
            <GameCard key={deal.dealID} deal={deal} />
          ))}
        </div>
      )}
    </div>
  );
}
