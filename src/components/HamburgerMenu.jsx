import { useState } from 'react'
import './Menu.css'

// 상단 오른쪽 햄버거 버튼과, 눌렀을 때 열리는 메뉴 서랍입니다.
export default function HamburgerMenu({ tab, onSelectTab, favoriteCount }) {
  const [open, setOpen] = useState(false)

  function select(next) {
    onSelectTab(next)
    setOpen(false)
  }

  return (
    <>
      <button className="hamburger" aria-label="메뉴 열기" onClick={() => setOpen(true)}>
        <span />
        <span />
        <span />
      </button>

      {open && (
        <div className="menu-overlay" onClick={() => setOpen(false)}>
          <nav className="menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="menu-head">
              <strong>메뉴</strong>
              <button onClick={() => setOpen(false)} aria-label="메뉴 닫기">
                ✕
              </button>
            </div>
            <button
              className={tab === 'recommend' ? 'menu-item active' : 'menu-item'}
              onClick={() => select('recommend')}
            >
              추천 곡
            </button>
            <button
              className={tab === 'favorites' ? 'menu-item active' : 'menu-item'}
              onClick={() => select('favorites')}
            >
              즐겨찾기 ({favoriteCount})
            </button>
          </nav>
        </div>
      )}
    </>
  )
}
