import { useState } from 'react';
import StarRating from './StarRating';

interface Props {
  initialRating?: number;
  initialText?: string;
  submitLabel?: string;
  onSubmit: (rating: number, text: string) => void;
  onCancel?: () => void;
}

export default function ReviewForm({
  initialRating = 5,
  initialText = '',
  submitLabel = 'Post review',
  onSubmit,
  onCancel,
}: Props) {
  const [rating, setRating] = useState(initialRating);
  const [text, setText] = useState(initialText);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit(rating, text.trim());
    setText('');
    setRating(5);
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Your rating</label>
        <StarRating rating={rating} onChange={setRating} />
      </div>
      <div className="form-row">
        <label htmlFor="review-text">Review</label>
        <textarea
          id="review-text"
          rows={3}
          value={text}
          placeholder="What did you think of this game?"
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <button type="submit" className="btn" disabled={!text.trim()}>
        {submitLabel}
      </button>
      {onCancel && (
        <button
          type="button"
          className="btn-secondary"
          style={{ marginLeft: '0.5rem' }}
          onClick={onCancel}
        >
          Cancel
        </button>
      )}
    </form>
  );
}
