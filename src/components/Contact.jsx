// Contact + 푸터 (CTA 반복, BACK TO THE TOP)
import { CONTACT, SITE } from '../content.js';
import HiddenObject from './HiddenObject.jsx';
import Kkangnaengi from './Kkangnaengi.jsx';
import { Reveal, Todo } from './Section.jsx';

function MailButton({ className = 'btn' }) {
  if (!CONTACT.email) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        이메일 준비 중
      </span>
    );
  }
  return (
    <a className={className} href={`mailto:${CONTACT.email}`} data-interactive>
      메일 보내기 ✉
    </a>
  );
}

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <Reveal className="contact__inner">
          <p className="eyebrow">CONTACT</p>
          <h2 id="contact-title" className="contact__title">
            {CONTACT.headline}
          </h2>
          <p className="contact__sub">{CONTACT.sub}</p>
          <div className="contact__actions">
            <MailButton />
            {CONTACT.linkedin && (
              <a className="btn btn--ghost" href={CONTACT.linkedin} target="_blank" rel="noreferrer" data-interactive>
                LinkedIn ↗
              </a>
            )}
          </div>
          {!CONTACT.email && (
            <p className="contact__todo">
              <Todo>이메일 주소를 content.js 에 넣으면 버튼이 켜집니다</Todo>
            </p>
          )}
        </Reveal>
        <Kkangnaengi className="contact__char" palette="pink" expression="wink" showSparkles={false} title="윙크하는 깡냉이" />
        <HiddenObject id="gem" className="contact__gem" />
      </section>

      <footer className="footer">
        <p className="footer__line">
          <span>
            {SITE.siteName} · {SITE.concept}
          </span>
          <span>{CONTACT.email ?? '연락처 준비 중'}</span>
        </p>
        <a href="#hero" className="footer__top" data-interactive>
          BACK TO THE TOP ↑
        </a>
        <p className="footer__credit">Headline font: Jua (SIL OFL) · Body font: Pretendard (SIL OFL)</p>
      </footer>
    </>
  );
}
