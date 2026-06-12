interface Props {
  rating: number;
  onChange?: (value: number) => void;
}


export default function StarRating({ rating, onChange }: Props) {
  const stars = [1, 2, 3, 4, 5];

  if (!onChange) {
    return (
      <span className="stars">
        {stars.map((s) => (s <= rating ? '★' : '☆'))}
      </span>
    );
  }

  return (
    <span className="stars">
      {stars.map((s) => (
        <span
          key={s}
          role="button"
          style={{ cursor: 'pointer' }}
          onClick={() => onChange(s)}
        >
          {s <= rating ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}
