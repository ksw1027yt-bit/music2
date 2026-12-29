export default function SongCard({ song, isPlaying, onPlay, isFavorite, onToggleFavorite }) {
  return (
    <article className="card">
      <img src={song.image} alt={`${song.album} 앨범 이미지`} />

      <div className="info">
        <h3>{song.title}</h3>
        <p className="artist">{song.artist}</p>
        <p className="album">{song.album}</p>
      </div>

      <div className="actions">
        <button onClick={() => onPlay(song)} disabled={!song.preview}>
          {isPlaying ? '⏸ 정지' : '▶ 미리 듣기'}
        </button>
        <button
          className="fav"
          onClick={() => onToggleFavorite(song)}
          aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
    </article>
  )
}
