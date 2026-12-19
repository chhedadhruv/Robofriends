'use client';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

export default function FavoriteButton({ name, active, onToggle, className = '' }) {
  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'active' : ''} ${className}`}
      aria-pressed={active}
      aria-label={`${active ? 'Remove' : 'Add'} ${name} ${active ? 'from' : 'to'} favorites`}
      onClick={onToggle}
    >
      {active ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
    </button>
  );
}
