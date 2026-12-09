// 홈 탭 About: 사이드(프로필 사진 + 기본 정보) / 메인(이야기 요약) / 하단(주요 스킬 4개)
// 데이터는 PortfolioContext 의 homeData — About Me 탭에서 고치면 바로 바뀝니다.
import { memo } from 'react';
import { BASIC_INFO_LABELS, SKILL_ICONS } from '../aboutMeData.js';
import { usePortfolio } from '../context/PortfolioContext.jsx';
import HiddenObject from './HiddenObject.jsx';
import Kkangnaengi from './Kkangnaengi.jsx';
import Section, { Reveal, Todo } from './Section.jsx';
import StatsCounter from './StatsCounter.jsx';

const ProfileCard = memo(function ProfileCard({ basicInfo }) {
  return (
    <Reveal as="aside" variant="left" className="home-profile" aria-label="기본 정보">
      <div className="home-profile__photo">
        {basicInfo.photo ? (
          <img src={basicInfo.photo} alt={`${basicInfo.name} 프로필 사진`} />
        ) : (
          <Kkangnaengi palette="yellow" expression="happy" showSparkles={false} title="프로필 사진 대신 깡냉이" />
        )}
      </div>
      <p className="home-profile__name">{basicInfo.name || <Todo>이름</Todo>}</p>
      <dl className="home-profile__info">
        {BASIC_INFO_LABELS.map(({ key, label }) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{basicInfo[key] || <Todo />}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
});

const StorySummary = memo(function StorySummary({ content }) {
  return (
    <div className="home-story">
      {content.map((c, i) => (
        <Reveal
          as="article"
          key={c.id}
          variant="right"
          delay={0.12 + i * 0.12}
          className={`home-story__item tone-${c.tone} ${i === 0 ? 'is-main' : ''}`}
        >
          <h3>{c.title}</h3>
          <p>{c.summary || <Todo>{c.placeholder}</Todo>}</p>
        </Reveal>
      ))}
    </div>
  );
});

export default function About() {
  const { homeData } = usePortfolio();

  return (
    <Section
      id="about"
      label="ABOUT"
      title="당연한 것에서 가능성을 찾는 사람"
      lead="당연하게 지나쳤던 것에서 가능성을 발견하고, 누구나 기억할 수 있는 새로운 브랜드 이야기를 만듭니다."
      className="about"
    >
      <StatsCounter />
      <div className="home-about">
        <ProfileCard basicInfo={homeData.basicInfo} />
        <StorySummary content={homeData.content} />

        <div className="home-about__foot">
          <ul className="home-about__skills" aria-label="주요 스킬">
            {homeData.skills.map((s) => (
              <li key={s.id} title={`${s.name} ${s.level}%`}>
                <span aria-hidden="true">{SKILL_ICONS[s.icon] ?? '✨'}</span>
                {s.name}
              </li>
            ))}
          </ul>
          <a href="#about-me" className="chip chip--solid home-more" data-interactive>
            더 알아보기 →
          </a>
        </div>
        <HiddenObject id="bulb" className="about__bulb" />
      </div>
    </Section>
  );
}
