import { useState } from 'react'
import './Player.css'

// 화면 하단에 고정되는 플레이어 바입니다. ☰ 버튼을 누르면 플레이리스트가 위로 펼쳐집니다.
export default function PlayerBar({
  song,
  isPlaying,
  queue,
  currentIndex,
  onToggle,
  onPrev,
  onNext,
  onSelect,
  onClose,
}) {
  const [showList, setShowList] = useState(false)

  return (
    <div className="player-wrap">
      {showList && (
        <ul className="playlist">
          {queue.map((s, i) => (
            <li key={s.id} className={s.id === song.id ? 'playlist-item current' : 'playlist-item'}>
              <button onClick={() => onSelect(s)} disabled={!s.preview}>
                <span className="pl-num">{i + 1}</span>
                <span className="pl-title">{s.title}</span>
                <span className="pl-artist">{s.artist}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="player-bar">
        <img src={song.image} alt="" />

        <div className="player-info">
          <strong>{song.title}</strong>
          <span>{song.artist}</span>
        </div>

        <div className="player-controls">
          <button onClick={onPrev} disabled={currentIndex <= 0} aria-label="이전 곡">
            ⏮
          </button>
          <button onClick={onToggle} aria-label={isPlaying ? '일시정지' : '재생'}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button
            onClick={onNext}
            disabled={currentIndex < 0 || currentIndex >= queue.length - 1}
            aria-label="다음 곡"
          >
            ⏭
          </button>
          <button onClick={() => setShowList((v) => !v)} aria-label="플레이리스트 보기">
            ☰
          </button>
          <button onClick={onClose} aria-label="플레이어 닫기">
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}
