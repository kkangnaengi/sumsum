// 숫자 카운터: 화면에 보이면 0부터 실제 숫자까지 올라갑니다.
// 숫자는 모두 사이트 데이터에서 세기 때문에, 프로젝트·스킬을 추가하면 자동으로 바뀝니다.
// (경력 연수는 신입이라 넣지 않았습니다 — 없는 숫자는 만들지 않기)
import { DEPLOYED_SITES, PROJECTS } from '../content.js';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { useCountUp, useInView } from '../hooks/useProgress.js';
import { Reveal } from './Section.jsx';

const COUNT_MS = 1600;

function StatItem({ value, unit, label, tone, start, delay }) {
  const count = useCountUp(value, start, COUNT_MS + delay);
  return (
    <Reveal as="li" variant="zoom" delay={delay / 1000} className={`stat tone-${tone}`}>
      <span className="stat__num" aria-hidden="true">
        {count}
        <small>{unit}</small>
      </span>
      <span className="stat__label">{label}</span>
      {/* 화면 낭독기에는 세는 중인 숫자 대신 최종 숫자를 한 번만 읽어 줍니다 */}
      <span className="sr-only">
        {label} {value}
        {unit}
      </span>
    </Reveal>
  );
}

export default function StatsCounter() {
  const { aboutMeData } = usePortfolio();
  const [ref, inView] = useInView(0.4);

  const stats = [
    { label: '완성한 프로젝트', value: PROJECTS.length, unit: '개', tone: 'sky' },
    { label: '직접 배포한 사이트', value: DEPLOYED_SITES.length, unit: '개', tone: 'pink' },
    { label: '다루는 도구', value: aboutMeData.skills.length, unit: '가지', tone: 'yellow' },
  ];

  return (
    <ul className="stats" ref={ref} aria-label="숫자로 보는 나">
      {stats.map((s, i) => (
        <StatItem key={s.label} {...s} start={inView} delay={i * 150} />
      ))}
    </ul>
  );
}
