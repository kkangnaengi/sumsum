// 홈 탭 Skills: 숙련도 상위 4개 (아이콘 + 이름) + "전체 스킬 보기"
import { memo } from 'react';
import { SKILL_ICONS, getCategory } from '../aboutMeData.js';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import HiddenObject from './HiddenObject.jsx';
import Section from './Section.jsx';

const SkillTile = memo(function SkillTile({ skill }) {
  const { deep, soft } = getCategory(skill.category);
  const tipId = `skill-tip-${skill.id}`;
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
      <span className="home-skill__icon" aria-hidden="true">
        {SKILL_ICONS[skill.icon] ?? '✨'}
      </span>
      <span className="home-skill__name">{skill.name}</span>
      <span className="home-skill__level">{skill.level}%</span>
    </li>
  );
});

export default function Skills() {
  const { homeData } = usePortfolio();

  return (
    <Section
      id="skills"
      label="SKILLS"
      title="가장 자신 있는 도구 네 가지"
      lead="숙련도가 높은 순서로 골랐어요."
      className="skills"
    >
      <div className="home-skills">
        <ol className="home-skills__list">
          {homeData.skills.map((s) => (
            <SkillTile key={s.id} skill={s} />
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
