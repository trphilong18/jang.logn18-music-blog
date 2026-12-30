import { Calendar, Play } from 'lucide-react';

export default function SongCard({ sheet, formatDate, onPlay }) {
  const isOriginals = String(sheet.genre ?? '').trim().toUpperCase() === 'ORIGINALS';

  return (
    <article className="song-card">
      <button className="song-card__open" onClick={() => onPlay(sheet)} aria-label={`Mở ${sheet.title}`}>
        <span className="song-card__play"><Play size={17} fill="currentColor" /></span>
        <span className="song-card__body">
          <strong className="song-card__title">{sheet.title}</strong>
          {sheet.artists && <span className="song-card__artist">{sheet.artists}</span>}
          <span className={`song-card__genre${isOriginals ? ' song-card__genre--original' : ''}`}>{sheet.genre}</span>
          <span className="song-card__date"><Calendar size={13} /> {formatDate(sheet.created_at)}</span>
        </span>
      </button>
    </article>
  );
}
