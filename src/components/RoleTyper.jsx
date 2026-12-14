// 첫 화면 "저는 ___ 입니다" 줄: 타이핑 → 잠깐 멈춤 → 지우기 → 다음 단어(모핑)
// - setTimeout 으로 리듬 제어 (타이핑 90ms · 지우기 45ms · 멈춤 1.6s)
// - 글자마다 <span> 으로 쪼개 transform + opacity 로 순서대로 등장
// - 단어는 움직이는 그라데이션 글씨 (background-clip: text)
// - 움직임 줄이기에서는 첫 단어를 가만히 보여 줌
import { useEffect, useState } from 'react';
import { useHidden } from '../hidden.jsx';

const TYPE_MS = 90;
const ERASE_MS = 45;
const HOLD_MS = 1600;
const GAP_MS = 350;

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function RoleTyper({ roles }) {
  const { calm } = useHidden();
  const still = calm || reduced();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(still ? roles[0].length : 0);
  const [mode, setMode] = useState('typing'); // typing | holding | erasing

  const word = roles[index];

  useEffect(() => {
    if (still) return undefined;
    let t;
    if (mode === 'typing') {
      if (count < word.length) t = setTimeout(() => setCount(count + 1), TYPE_MS);
      else t = setTimeout(() => setMode('erasing'), HOLD_MS);
    } else if (count > 0) {
      t = setTimeout(() => setCount(count - 1), ERASE_MS);
    } else {
      t = setTimeout(() => {
        setIndex((i) => (i + 1) % roles.length);
        setMode('typing');
      }, GAP_MS);
    }
    return () => clearTimeout(t);
  }, [still, mode, count, word, roles.length]);

  return (
    <p className="role" aria-label={`저는 ${roles.join(', ')} 입니다.`}>
      <span className="role__lead" aria-hidden="true">저는</span>
      <span className="role__word" aria-hidden="true">
        <span className="role__sizer">{word}</span>
        <span className="role__typed">
          {/* key 에 단어 번호를 넣어 단어가 바뀔 때마다 글자 애니메이션이 처음부터 다시 */}
          {[...word].slice(0, count).map((ch, i) => (
            <span key={`${index}-${i}`} className="role__char">{ch}</span>
          ))}
          <span className={`role__caret ${still ? 'is-idle' : ''}`} />
        </span>
      </span>
      <span className="role__tail" aria-hidden="true">입니다.</span>
    </p>
  );
}
