import { useEffect, useState } from 'react'

const STORAGE_KEY = 'mood-music-favorites'

// 즐겨찾기 목록을 LocalStorage에 저장하고 불러오는 커스텀 훅입니다.
export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })

  // favorites가 바뀔 때마다 LocalStorage에 저장합니다.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(song) {
    setFavorites((prev) =>
      prev.some((f) => f.id === song.id)
        ? prev.filter((f) => f.id !== song.id)
        : [...prev, song],
    )
  }

  const isFavorite = (id) => favorites.some((f) => f.id === id)

  return { favorites, toggleFavorite, isFavorite }
}
