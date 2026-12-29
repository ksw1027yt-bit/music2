// iTunes Search API로 노래를 검색하고, 화면에서 쓰기 편한 모양으로 바꿉니다.
export async function searchSongs(term, limit = 20) {
  const url =
    `https://itunes.apple.com/search?term=${encodeURIComponent(term)}` +
    `&media=music&entity=song&limit=${limit}`

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('검색 요청이 실패했어요.')
  }

  const data = await res.json()

  return data.results.map((track) => ({
    id: track.trackId,
    title: track.trackName,
    artist: track.artistName,
    album: track.collectionName,
    // 기본 이미지는 100px이라 300px 이미지로 바꿔서 씁니다.
    image: track.artworkUrl100?.replace('100x100bb', '300x300bb'),
    preview: track.previewUrl, // 30초 미리듣기 주소
    link: track.trackViewUrl,
  }))
}
