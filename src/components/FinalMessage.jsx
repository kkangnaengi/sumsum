// 알림(오브젝트 발견) + 5개를 다 찾았을 때의 최종 메시지
import { useEffect, useRef } from 'react';
import { FINAL_MESSAGE, OBJECTS } from '../content.js';
import { useHidden } from '../hidden.jsx';
import Kkangnaengi from './Kkangnaengi.jsx';
import ObjectIcon from './ObjectIcon.jsx';

export function Toast() {
  const { toast } = useHidden();
  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      {toast && (
        <p className="toast" key={toast}>
          ✦ {toast}
        </p>
      )}
    </div>
  );
}

export default function FinalMessage() {
  const { showFinal, setShowFinal, reset } = useHidden();
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (showFinal && !dialog.open) dialog.showModal();
    if (!showFinal && dialog.open) dialog.close();
  }, [showFinal]);

  const close = () => setShowFinal(false);

  return (
    <dialog
      ref={ref}
      className="final"
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="final-title"
    >
      {showFinal && (
        <div className="final__body">
          <div className="final__orbit" aria-hidden="true">
            {OBJECTS.map((o, i) => (
              <span key={o.id} className="final__obj" style={{ '--i': i }}>
                <ObjectIcon id={o.id} />
              </span>
            ))}
            <Kkangnaengi className="final__char" palette="yellow" expression="happy" showSparkles={false} title="" />
          </div>
          <p className="eyebrow">YOU FOUND ALL 5</p>
          <h2 id="final-title" className="final__title">
            {FINAL_MESSAGE.split('\n').map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
          <ul className="final__list">
            {OBJECTS.map((o) => (
              <li key={o.id}>
                {o.name} · {o.meaning}
              </li>
            ))}
          </ul>
          <div className="final__actions">
            <a href="#contact" className="btn" onClick={close} data-interactive>
              함께 이야기 만들기
            </a>
            <button type="button" className="btn btn--ghost" onClick={reset} data-interactive>
              처음부터 다시
            </button>
          </div>
          <button type="button" className="final__close" onClick={close} aria-label="닫기" data-interactive>
            ✕
          </button>
        </div>
      )}
    </dialog>
  );
}
