// 섹션 공통 틀: 영문 라벨 + 한글 제목(스크롤하면 등장), 그리고 Reveal 헬퍼
import { useEffect, useRef, useState } from 'react';

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={{ '--delay': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default function Section({ id, label, title, lead, className = '', children }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="section__inner">
        <Reveal className="section__head">
          <p className="eyebrow">{label}</p>
          <h2 id={`${id}-title`} className="section__title">
            {title}
          </h2>
          {lead && <p className="section__lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Todo({ children = '작성 예정' }) {
  return <span className="todo">✏️ {children}</span>;
}
