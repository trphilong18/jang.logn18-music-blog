// Lyrics stay inside the sidebar; the content area scrolls independently when expanded.
export default function LyricsSection({ track }) {
  if (!track?.description?.trim()) return null;

  return (
    <details className="player-lyrics">
      <summary className="font-title">Ca từ</summary>
      <div className="player-lyrics__content">
        <p>{track.description}</p>
      </div>
    </details>
  );
}
