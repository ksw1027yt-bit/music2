import { useEffect, useRef, useState } from 'react'
import { MOODS } from './data/moods'
import { searchSongs } from './api/itunes'
import { useFavorites } from './hooks/useFavorites'
import SongCard from './components/SongCard'
import HamburgerMenu from './components/HamburgerMenu'
import PlayerBar from './components/PlayerBar'
import './App.css'

export default function App() {
  const [mood, setMood] = useState(MOODS[0])
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSong, setCurrentSong] = useState(null)
  const playingId = isPlaying && currentSong ? currentSong.id : null
  const [tab, setTab] = useState('recommend') // 'recommend' | 'favorites'

  const audioRef = useRef(null)
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  // 오디오 객체는 한 개만 만들어 재사용합니다.
  // 재생 상태는 audio 이벤트로 받아서 ▶/⏸ 표시와 맞춥니다.
  useEffect(() => {
    const audio = new Audio()
    audioRef.current = audio
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onPause)
    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onPause)
    }
  }, [])

  // 기분(mood)이 바뀔 때마다 새 노래 목록을 가져옵니다.
  useEffect(() => {
    let ignore = false
    setLoading(true)
    setError('')

    searchSongs(mood.term)
      .then((result) => {
        if (!ignore) setSongs(result)
      })
      .catch(() => {
        if (!ignore) setError('노래를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.')
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [mood])

  function handlePlayError(err) {
    console.error('재생 실패:', err)
    setIsPlaying(false)
    setError('음악을 재생하지 못했어요. 브라우저 콘솔(F12)의 오류 메시지를 확인해 주세요.')
  }

  function handlePlay(song) {
    const audio = audioRef.current

    if (!song.preview) {
      setError('이 곡은 미리 듣기 음원이 없어요.')
      return
    }

    // 지금 재생 중인 곡을 다시 누르면 재생/일시정지만 바꿉니다.
    if (currentSong?.id === song.id) {
      if (audio.paused) audio.play().catch(handlePlayError)
      else audio.pause()
      return
    }

    setCurrentSong(song)
    audio.pause()
    audio.src = song.preview
    audio.play().then(() => setError('')).catch(handlePlayError)
  }

  function playAt(index) {
    const target = list[index]
    if (target) handlePlay(target)
  }

  function handleClosePlayer() {
    audioRef.current.pause()
    setCurrentSong(null)
  }

  function handleChangeMood(next) {
    audioRef.current.pause()
    setCurrentSong(null)
    setMood(next)
  }

  const list = tab === 'recommend' ? songs : favorites
  const currentIndex = currentSong ? list.findIndex((s) => s.id === currentSong.id) : -1

  return (
    <div
      className={currentSong ? 'app has-player' : 'app'}
      style={{ '--bg': mood.color, '--fg': mood.text }}
    >
      <div className="topbar">
        <div className="brand">
          <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
          <span>Mood Music</span>
        </div>
        <HamburgerMenu
          tab={tab}
          onSelectTab={setTab}
          favoriteCount={favorites.length}
        />
      </div>

      <header>
        <h1>🎵 기분별 음악 추천</h1>
        <p>지금 기분을 골라보세요</p>
      </header>

      <div className="moods">
        {MOODS.map((m) => (
          <button
            key={m.id}
            className={m.id === mood.id ? 'mood active' : 'mood'}
            onClick={() => handleChangeMood(m)}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      {tab === 'recommend' && loading && <p className="status">불러오는 중...</p>}
      {error && <p className="status error">{error}</p>}
      {tab === 'favorites' && favorites.length === 0 && (
        <p className="status">아직 즐겨찾기한 곡이 없어요. ☆ 을 눌러 추가해 보세요.</p>
      )}

      <section className="grid">
        {list.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            isPlaying={playingId === song.id}
            onPlay={handlePlay}
            isFavorite={isFavorite(song.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </section>

      {currentSong && (
        <PlayerBar
          song={currentSong}
          isPlaying={isPlaying}
          queue={list}
          currentIndex={currentIndex}
          onToggle={() => handlePlay(currentSong)}
          onPrev={() => playAt(currentIndex - 1)}
          onNext={() => playAt(currentIndex + 1)}
          onSelect={handlePlay}
          onClose={handleClosePlayer}
        />
      )}
    </div>
  )
}
