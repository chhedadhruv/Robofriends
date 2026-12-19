'use client';
import { useState } from 'react';
import { FaCopy, FaShareAlt } from 'react-icons/fa';
import FavoriteButton from './FavoriteButton';
import { useFavorites } from '@/lib/useLocalStorage';

export default function RobotActions({ robot, url }) {
  const { isFav, toggle } = useFavorites();
  const [msg, setMsg] = useState('');

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 2000); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(robot.email); flash('Email copied'); }
    catch { flash('Copy failed'); }
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: robot.name, url });
      else { await navigator.clipboard.writeText(url); flash('Link copied'); }
    } catch {}
  };

  return (
    <div className="detail-actions">
      <button type="button" className="btn-primary" onClick={copy}><FaCopy aria-hidden="true" /> Copy email</button>
      <button type="button" className="btn-secondary" onClick={share}><FaShareAlt aria-hidden="true" /> Share</button>
      <FavoriteButton name={robot.name} active={isFav(robot.id)} onToggle={() => toggle(robot.id)} className="detail-fav" />
      <span role="status" aria-live="polite" className="toast">{msg}</span>
    </div>
  );
}
