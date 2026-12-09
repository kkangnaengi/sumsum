// 홈 탭 Skills: 숙련도 상위 4개 + "전체 스킬 보기"
// - 원형 프로그래스(SVG): 화면에 보이면 원이 숙련도만큼 그려지고(stroke-dashoffset), 숫자도 함께 셉니다.
import { memo } from 'react';
import { SKILL_ICONS, getCategory } from '../aboutMeData.js';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import { useCountUp, useInView } from '../hooks/useProgress.js';
import HiddenObject from './HiddenObject.jsx';
import Section from './Section.jsx';

const RING_MS = 1400; // 원이 그려지는 시간 = 숫자 세는 시간

const SkillTile = memo(function SkillTile({ skill, start }) {
  const { deep, soft } = getCategory(skill.category);
  const tipId = `skill-tip-${skill.id}`;
  const count = useCountUp(skill.level, start, RING_MS);
  return (
    <li
      className="home-skill"
      style={{ '--skill-deep': deep, '--skill-soft': soft }}
      tabIndex={0}
      aria-describedby={skill.description ? tipId : undefined}
      data-touch
    >
      {skill.description && (
        <span className="home-skill__tip" role="tooltip" id={tipId}>
          {skill.description}
        </span>
      )}
      <span className="skill-ring" style={{ '--ring-ms': `${RING_MS}ms` }} aria-hidden="true">
        {/* pathLength=100 → dashoffset 을 (100 - 숙련도)로 두면 그만큼 원이 그려집니다 */}
        <svg className="skill-ring__svg" viewBox="0 0 100 100">
          <circle className="skill-ring__track" cx="50" cy="50" r="44" pathLength="100" />
          <circle
            className="skill-ring__bar"
            cx="50"
            cy="50"
            r="44"
            pathLength="100"
            style={{ strokeDashoffset: start ? 100 - skill.level : 100 }}
          />
        </svg>
        <span className="home-skill__icon">{SKILL_ICONS[skill.icon] ?? '✨'}</span>
      </span>
      <span className="home-skill__name">{skill.name}</span>
      <span className="home-skill__level" aria-label={`숙련도 ${skill.level}%`}>
        {count}%
      </span>
    </li>
  );
});

export default function Skills() {
  const { homeData } = usePortfolio();
  const [listRef, inView] = useInView(0.3);

  return (
    <Section
      id="skills"
      label="SKILLS"
      title="가장 자신 있는 도구 네 가지"
      lead="숙련도가 높은 순서로 골랐어요."
      className="skills"
    >
      <div className="home-skills">
        <ol className="home-skills__list" ref={listRef}>
          {homeData.skills.map((s) => (
            <SkillTile key={s.id} skill={s} start={inView} />
          ))}
        </ol>
        <HiddenObject id="pencil" className="skills__pencil" />
      </div>
      <p className="home-skills__more">
        <a href="#about-me-skills" className="chip chip--solid home-more" data-interactive>
          전체 스킬 보기 →
        </a>
      </p>
    </Section>
  );
}
