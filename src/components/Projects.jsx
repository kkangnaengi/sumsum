// Projects: 옆으로 넘기는 카드 슬라이드(edle 참고, 마우스로 드래그) + 상세(문제 → 인사이트 → 콘셉트 → 확장 → 결과)
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, STEP_LABELS } from '../content.js';
import HiddenObject from './HiddenObject.jsx';
import Section, { Reveal, Todo } from './Section.jsx';

// 썸네일: 이미지가 도착하기 전까지 반짝이는 스켈레톤을 보여 주고, 도착하면 부드럽게 나타납니다
function ThumbImage({ src }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span className="skeleton skeleton--fill" />}
      <img
        className={`work-card__thumb-img ${loaded ? 'is-loaded' : ''}`}
        src={src}
        alt=""
        draggable="false"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        ref={(img) => img?.complete && img.naturalWidth > 0 && !loaded && setLoaded(true)}
      />
    </>
  );
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <article className={`project-dialog__body tone-${project.color}`}>
          <button type="button" className="project-dialog__close" onClick={onClose} aria-label="닫기" data-interactive>
            ✕
          </button>
          <p className="eyebrow">
            PROJECT {project.no} · {project.labels.join(' / ')}
          </p>
          <h3 id="project-dialog-title" className="project-dialog__title">
            {project.title}
          </h3>
          <p className="project-dialog__one">{project.oneLine}</p>

          <ol className="steps">
            {STEP_LABELS.map(([key, en, ko], i) => (
              <li key={key} className="steps__item">
                <span className="steps__no">{i + 1}</span>
                <div>
                  <p className="steps__label">
                    {en} <span>{ko}</span>
                  </p>
                  <p className="steps__text">{project.steps[key] ?? <Todo>본인 말로 채울 칸</Todo>}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="project-dialog__meta">
            <p>
              <strong>구성</strong> {project.parts.join(' · ')}
            </p>
            <p>
              <strong>보여 주는 역량</strong> {project.skills.join(', ')}
            </p>
          </div>
          <a className="btn" href={project.link} target="_blank" rel="noreferrer" data-interactive>
            사이트 바로 가기 ↗
          </a>
        </article>
      )}
    </dialog>
  );
}


// 마우스로 잡아 끄는 가로 슬라이드. 터치는 브라우저 기본 스와이프를 그대로 씁니다.
function useDragScroll() {
  const ref = useRef(null);
  const drag = useRef({ down: false, moved: false, startX: 0, startLeft: 0 });
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };

  useEffect(() => {
    updateEdge();
    window.addEventListener('resize', updateEdge);
    return () => window.removeEventListener('resize', updateEdge);
  }, []);

  const end = () => {
    drag.current.down = false;
    ref.current?.classList.remove('is-grabbing');
  };

  const handlers = {
    onPointerDown: (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag.current = { down: true, moved: false, startX: e.clientX, startLeft: ref.current.scrollLeft };
    },
    onPointerMove: (e) => {
      const d = drag.current;
      if (!d.down) return;
      const dx = e.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        ref.current.classList.add('is-grabbing');
      }
      if (d.moved) ref.current.scrollLeft = d.startLeft - dx;
    },
    onPointerUp: end,
    onPointerLeave: end,
    // 끌었다 놓은 경우에는 카드가 열리지 않게 막습니다.
    onClickCapture: (e) => {
      if (drag.current.moved) {
        e.preventDefault();
        e.stopPropagation();
        drag.current.moved = false;
      }
    },
    onDragStart: (e) => e.preventDefault(),
    onScroll: updateEdge,
  };

  const step = (dir) => {
    const el = ref.current;
    const card = el.querySelector('.works__slide');
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: 'smooth' });
  };

  return { ref, handlers, edge, step };
}

export default function Projects() {
  const [active, setActive] = useState(null);
  const { ref, handlers, edge, step } = useDragScroll();

  return (
    <Section
      id="works"
      label="WORKS"
      title="숨은 가능성을 이야기로 만든 기록"
      lead="모든 프로젝트는 같은 순서로 정리했어요. 문제 → 인사이트 → 콘셉트 → 확장 → 결과."
      className="works"
    >
      <div className="works__wrap">
        <div className="works__nav">
          {/* 마우스 화면에서는 커서 DRAG 배지가 안내하므로, 터치 화면에서만 보입니다 */}
          <p className="works__hint">
            옆으로 넘겨 보세요<span aria-hidden="true"> →</span>
          </p>
          <div className="works__arrows">
            <button type="button" className="works__arrow" onClick={() => step(-1)} disabled={edge.start} aria-label="이전 프로젝트" data-interactive>
              ←
            </button>
            <button type="button" className="works__arrow" onClick={() => step(1)} disabled={edge.end} aria-label="다음 프로젝트" data-interactive>
              →
            </button>
          </div>
        </div>

        <div
          className="works__track"
          ref={ref}
          data-cursor="drag"
          data-cursor-force
          role="region"
          aria-label="기획 사례 목록 (옆으로 넘겨 보기)"
          tabIndex={0}
          {...handlers}
        >
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} className="works__slide" delay={i * 0.08}>
              <button
                type="button"
                className="work-card"
                onClick={() => setActive(p)}
                aria-haspopup="dialog"
                data-interactive
                data-touch
              >
                <span className={`work-card__thumb tone-${p.color}${p.thumb ? ' has-image' : ''}`} aria-hidden="true">
                  {p.thumb && <ThumbImage src={p.thumb} />}
                  {/* 호버하면 아래에서 올라오는 정보: 주요 기능 3개 + 자세히 보기 */}
                  <span className="work-card__overlay">
                    <span className="work-card__overlay-parts">
                      {p.parts.slice(0, 3).map((part) => (
                        <span key={part} className="work-card__overlay-part">
                          {part}
                        </span>
                      ))}
                    </span>
                    <span className="work-card__overlay-cta">자세히 보기 →</span>
                  </span>
                  <span className="work-card__thumb-no">{p.no}</span>
                  {!p.thumb && <span className="work-card__thumb-title">{p.titleEn}</span>}
                </span>
                <span className="work-card__title">{p.title}</span>
                <span className="work-card__one">{p.oneLine}</span>
                <span className="work-card__insight">💡 {p.insight}</span>
              </button>
            </Reveal>
          ))}
          <Reveal className="works__slide" delay={0.16}>
            <div className="work-card work-card--empty">
              <span className="work-card__thumb" aria-hidden="true">
                <span className="work-card__thumb-no">03</span>
                <span className="work-card__thumb-title">COMING SOON</span>
              </span>
              <span className="work-card__title">브랜드 기획 사례</span>
              <span className="work-card__one">
                분석 → 콘셉트 → 결과가 담긴 브랜드 기획 사례를 준비하고 있어요.
              </span>
            </div>
          </Reveal>
        </div>
        <HiddenObject id="puzzle" className="works__puzzle" />
      </div>
      <ProjectDialog project={active} onClose={() => setActive(null)} />
    </Section>
  );
}
