// 상단 고정 바: 로고, 오브젝트 진행도(0/5), 내용만 보기, 연락하기, 햄버거 메뉴
import { useEffect, useRef, useState } from 'react';
import { NAV, OBJECTS, SITE } from '../content.js';
import { useHidden } from '../hidden.jsx';
import Kkangnaengi from './Kkangnaengi.jsx';
import ObjectIcon from './ObjectIcon.jsx';

export default function Header({ page = 'home' }) {
  const { found, calm, setCalm, complete, setShowFinal, reset } = useHidden();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const menuRef = useRef(null);

  // Hero(어두운 배경) 위에 있을 때와 아닐 때 헤더 색을 바꿉니다.
  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) {
      setDark(false); // About Me 탭에는 어두운 Hero 가 없음
      return undefined;
    }
    const update = () => setDark(window.scrollY < hero.offsetHeight - 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [page]);

  // 메뉴: Esc로 닫기, 열리면 첫 링크로 포커스
  useEffect(() => {
    if (!open) return undefined;
    menuRef.current?.querySelector('a')?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header ${dark && !open ? 'header--dark' : ''}`}>
      {/* 로고를 누르면 맨 위로 가면서 숨은 오브젝트 찾기를 처음부터 다시 시작합니다 */}
      <a
        href="#hero"
        className="header__logo"
        onClick={() => found.length > 0 && reset()}
        title="처음으로 (숨은 오브젝트 찾기 다시 시작)"
        data-interactive
      >
        <span className="header__logo-text">{SITE.logo}</span>
        {/* "숨숨" 글자 뒤에 숨어서 빼꼼 얼굴을 내미는 깡냉이 */}
        <span className="header__logo-peek" aria-hidden="true">
          <Kkangnaengi palette="yellow" expression="default" showSparkles={false} title="" />
        </span>
      </a>

      <button
        type="button"
        className={`progress ${complete ? 'progress--done' : ''}`}
        onClick={() => complete && setShowFinal(true)}
        aria-label={`숨은 오브젝트 ${OBJECTS.length}개 중 ${found.length}개 찾음${complete ? '. 최종 메시지 다시 보기' : ''}`}
        data-interactive
      >
        <span className="progress__slots" aria-hidden="true">
          {OBJECTS.map((o) => (
            <span key={o.id} className={`progress__slot ${found.includes(o.id) ? 'is-on' : ''}`} title={o.name}>
              {found.includes(o.id) ? <ObjectIcon id={o.id} /> : '?'}
            </span>
          ))}
        </span>
        <span className="progress__count" aria-hidden="true">
          {found.length}/{OBJECTS.length}
        </span>
      </button>

      <div className="header__actions">
        <button
          type="button"
          className="chip header__calm"
          aria-pressed={calm}
          onClick={() => setCalm(!calm)}
          title="움직임을 끄고, 숨은 오브젝트를 모두 드러내 내용만 빠르게 봅니다"
          data-interactive
        >
          {calm ? '효과 켜기' : '내용만 보기'}
        </button>
        <a href="#contact" className="chip chip--solid" data-interactive>
          연락하기
        </a>
        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          onClick={() => setOpen(!open)}
          data-interactive
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav id="site-menu" className={`menu ${open ? 'is-open' : ''}`} ref={menuRef} aria-label="섹션 메뉴" hidden={!open}>
        <ol>
          {NAV.map((n, i) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                aria-current={n.id === 'about-me' && page === 'about-me' ? 'page' : undefined}
                data-interactive
              >
                <span className="menu__no">0{i + 1}</span>
                <span className="menu__en">{n.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <button type="button" className="chip menu__calm" aria-pressed={calm} onClick={() => setCalm(!calm)} data-interactive>
          {calm ? '효과 다시 켜기' : '내용만 보기 (움직임 끄기)'}
        </button>
      </nav>
    </header>
  );
}
