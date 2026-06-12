import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGame, getStores } from '../api/cheapshark';
import { useApp } from '../context/AppContext';
import ReviewForm from '../components/ReviewForm';
import StarRating from '../components/StarRating';
import type { GameInfo } from '../types';


export default function GameDetail() {
  const { id = '' } = useParams();
  const { profile, reviewsForGame, addReview, updateReview, deleteReview } =
    useApp();

  const [game, setGame] = useState<GameInfo | null>(null);
  const [stores, setStores] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([getGame(id), getStores()])
      .then(([g, s]) => {
        setGame(g);
        setStores(Object.fromEntries(s.map((st) => [st.storeID, st.storeName])));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const reviews = reviewsForGame(id);

  if (loading) return <div className="container loading">Loading game…</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!game) return null;

  return (
    <div className="container game-detail">
      <Link to="/deals">← Back to browse</Link>

      <div className="header" style={{ marginTop: '1rem' }}>
        <img src={game.info.thumb} alt={game.info.title} />
        <div className="meta">
          <h1>{game.info.title}</h1>
          <p>
            Cheapest ever:{' '}
            <strong>${game.cheapestPriceEver.price}</strong>
          </p>

          <h3 style={{ marginTop: '1rem' }}>Available deals</h3>
          <ul className="deals-list">
            {game.deals.map((d) => (
              <li key={d.dealID}>
                <span>{stores[d.storeID] ?? `Store ${d.storeID}`}</span>
                <span>
                  <strong style={{ color: '#ff4d6d' }}>${d.price}</strong>{' '}
                  <a
                    href={`https://www.cheapshark.com/redirect?dealID=${d.dealID}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get deal →
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="reviews">
        <h2>Reviews ({reviews.length})</h2>

        
        {profile ? (
          <ReviewForm
            onSubmit={(rating, text) =>
              addReview({ gameID: id, rating, text, author: profile.name })
            }
          />
        ) : (
          <p className="empty">
            <Link to="/profile">Create a profile</Link> to write a review.
          </p>
        )}

        {reviews.length === 0 && (
          <p className="empty">No reviews yet. Be the first!</p>
        )}

        {reviews.map((r) =>
          editingId === r.id ? (
            <ReviewForm
              key={r.id}
              initialRating={r.rating}
              initialText={r.text}
              submitLabel="Save changes"
              onSubmit={(rating, text) => {
                updateReview(r.id, { rating, text });
                setEditingId(null);
              }}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <div className="review" key={r.id}>
              <StarRating rating={r.rating} />
              <p className="review-body">{r.text}</p>
              <small style={{ color: '#6b6577' }}>
                by {r.author} · {new Date(r.createdAt).toLocaleDateString()}
              </small>
              {/* Author can edit/delete their own reviews */}
              {profile?.name === r.author && (
                <div className="review-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => setEditingId(r.id)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-secondary"
                    onClick={() => deleteReview(r.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </section>
    </div>
  );
}
