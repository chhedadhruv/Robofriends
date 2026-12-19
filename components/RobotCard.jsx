'use client';
import { useState } from 'react';
import Link from 'next/link';
import FavoriteButton from './FavoriteButton';

function Highlight({ text, terms }) {
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? <mark key={i} className="search-highlight">{part}</mark> : part
  );
}

export default function RobotCard({ robot, src, terms, isFav, onToggleFav, priority }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <li className="robot-card">
      <FavoriteButton name={robot.name} active={isFav} onToggle={() => onToggleFav(robot.id)} className="card-fav" />
      <Link href={`/robot/${encodeURIComponent(robot.id)}`} className="card-link">
        <div className={`card-image-wrapper ${loaded ? 'loaded' : 'skeleton'}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`Avatar of ${robot.name}`}
            width={300}
            height={300}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="robot-image"
            onLoad={() => setLoaded(true)}
            ref={(el) => el?.complete && !loaded && setLoaded(true)}
          />
        </div>
        <div className="card-body">
          <h2 className="robot-name"><Highlight text={robot.name} terms={terms} /></h2>
          <p className="robot-email"><Highlight text={robot.email} terms={terms} /></p>
        </div>
      </Link>
    </li>
  );
}
