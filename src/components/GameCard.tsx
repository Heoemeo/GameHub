import { Link } from 'react-router-dom';
import type { Deal } from '../types';


export default function GameCard({ deal }: { deal: Deal }) {
  const savings = Math.round(Number(deal.savings));

  return (
    <Link to={`/game/${deal.gameID}`} className="game-card">
      <img className="thumb" src={deal.thumb} alt={deal.title} loading="lazy" />
      <div className="info">
        <div className="title">{deal.title}</div>
        <div className="prices">
          <span className="sale">${deal.salePrice}</span>
          {savings > 0 && <span className="normal">${deal.normalPrice}</span>}
          {savings > 0 && <span className="savings">-{savings}%</span>}
        </div>
      </div>
    </Link>
  );
}
