// 섹션 곳곳에 숨겨 두는 오브젝트 버튼. 누르면 획득, 진행도에 채워집니다.
import { OBJECTS } from '../content.js';
import { useHidden } from '../hidden.jsx';
import ObjectIcon from './ObjectIcon.jsx';

export default function HiddenObject({ id, style, className = '' }) {
  const { found, find, hintId } = useHidden();
  const obj = OBJECTS.find((o) => o.id === id);
  const isFound = found.includes(id);
  const isHint = hintId === id;

  return (
    <button
      type="button"
      className={`hidden-obj ${isFound ? 'is-found' : ''} ${isHint ? 'is-hint' : ''} ${className}`}
      style={style}
      onClick={() => find(id)}
      disabled={isFound}
      aria-label={isFound ? `${obj.name}: 이미 찾았어요` : `숨은 오브젝트 ${obj.name} 찾기`}
      data-interactive
    >
      <ObjectIcon id={id} className="hidden-obj__icon" />
      {isHint && !isFound && (
        <span className="bubble bubble--small hidden-obj__hint" aria-hidden="true">
          Psst!
        </span>
      )}
      {isFound && (
        <span className="hidden-obj__tag" aria-hidden="true">
          {obj.meaning}
        </span>
      )}
    </button>
  );
}
