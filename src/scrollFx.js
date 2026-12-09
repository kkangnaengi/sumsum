// 스크롤 효과 엔진 (스타일은 src/scroll.css)
//  - 스크롤할 때마다 CSS 변수만 바꾸고, 실제 움직임은 CSS transform(translate3d·scale)이 합니다.
//      --hero-y          : Hero 가 화면에 있는 동안의 스크롤 양(px, 숫자) → 패럴렉스·Hero 글 흐려짐
//      --scroll-progress : 페이지 전체에서 얼마나 내려왔는지 0~1 → 상단 진행 바
//      html.is-scrolled  : 조금이라도 내려오면 상단 바에 그림자
//  - 성능: 스크롤은 requestAnimationFrame 으로 throttle(한 화면 그리기에 한 번만),
//          창 크기 변경은 debounce(멈춘 뒤 한 번만) 로 페이지 길이를 다시 잽니다.
//          Hero 가 화면 밖이면 --hero-y 를 더 바꾸지 않습니다.

/** 마지막 호출 뒤 wait ms 동안 조용하면 한 번 실행 */
export function debounce(fn, wait = 150) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** 한 프레임(약 16ms)에 최대 한 번만 실행 */
export function rafThrottle(fn) {
  let queued = false;
  return (...args) => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      fn(...args);
    });
  };
}

let installed = false;

export function setupScrollFx() {
  if (installed || typeof window === 'undefined') return;
  installed = true;

  const root = document.documentElement;
  let maxScroll = 1;
  let viewH = window.innerHeight;
  let lastHeroY = -1;
  let lastHero = null; // 탭을 오가며 Hero 가 새로 그려지면 값을 다시 넣기 위해
  let scrolled = null;

  const measure = () => {
    viewH = window.innerHeight;
    maxScroll = Math.max(1, root.scrollHeight - viewH);
  };

  const update = () => {
    const y = window.scrollY;

    // 상단 진행 바 (0~1)
    root.style.setProperty('--scroll-progress', Math.min(1, y / maxScroll).toFixed(4));

    // Hero 패럴렉스: Hero 가 보이는 동안만 값 갱신 (화면 1.2배까지)
    const hero = document.getElementById('hero');
    if (hero) {
      const heroY = Math.round(Math.min(y, viewH * 1.2));
      if (heroY !== lastHeroY || hero !== lastHero) {
        hero.style.setProperty('--hero-y', heroY);
        lastHeroY = heroY;
        lastHero = hero;
      }
    }

    // 상단 바 그림자 (바뀔 때만 클래스 변경)
    const isScrolled = y > 12;
    if (isScrolled !== scrolled) {
      root.classList.toggle('is-scrolled', isScrolled);
      scrolled = isScrolled;
    }
  };

  const onScroll = rafThrottle(update);
  const onResize = debounce(() => {
    measure();
    update();
  }, 150);

  // 탭 전환·이미지 로딩으로 페이지 길이가 바뀌는 경우도 debounce 로 다시 잼
  const ro = new ResizeObserver(onResize);
  ro.observe(document.body);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  measure();
  update();
}
