import { Link } from 'react-router-dom';
import SubjectCard from '../../components/SubjectCard/SubjectCard.jsx';
import subjects from '../../data/subjects/index.js';
import { getHandbooksSummary } from '../../data/handbooksRegistry.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import { localizeSubject } from '../../i18n/thaiTranslations.js';
import { ArrowRightIcon, BookOpenIcon } from '../../components/Icons/UiIcons.jsx';
import './Home.css';

export default function Home() {
  const { lang, t } = useLanguage();
  const { getSubjectAccent } = useTheme();
  const localizedSubjects = subjects.map((s) => localizeSubject(s, lang));
  const totalTopics = localizedSubjects.reduce((acc, s) => acc + s.topics.length, 0);
  const handbooksSummary = getHandbooksSummary();

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-copy">
          <p className="eyebrow">
            {t('STEM Study Bench · 2D / 3D / IDE', 'ห้องทดลองเรียนรู้ STEM · 2D / 3D / IDE')}
          </p>
          <h1 className="home__title">
            {t(
              'Interactive simulations and derivations for university'
            )}
          </h1>
          <p className="home__subtitle">
            {t(
              'Structured explanations paired with 2D and 3D parameter labs, equation variable breakdowns, an in-browser code runner, and downloadable reference handbooks.',
              'คำอธิบายเชิงลึกควบคู่กับห้องทดลองจำลองภาพ 2D และ 3D การวิเคราะห์ตัวแปรในสมการ ตัวรันโค้ดในเบราว์เซอร์ และคลังเอกสารสรุป PDF'
            )}
          </p>
        </div>

        <aside className="home__index-card" aria-label={t('Curriculum index', 'สารบัญหลักสูตร')}>
          <div className="home__index-head">
            <span className="home__index-title">{t('Curriculum index', 'โครงสร้างหลักสูตร')}</span>
            <span className="home__index-total">
              {totalTopics} {t('topics', 'บทเรียน')}
            </span>
          </div>

          <ul className="home__index-list">
            {localizedSubjects.map((subj, idx) => (
              <li key={subj.id}>
                <Link
                  to={`/subjects/${subj.id}`}
                  className="home__index-row"
                  style={{ '--subj-accent': getSubjectAccent(subj.id, subj.accent) }}
                >
                  <span className="home__index-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="home__index-dot" aria-hidden="true" />
                  <span className="home__index-name">{subj.title}</span>
                  <span className="home__index-mode">
                    {subj.id === 'com-prog' ? 'IDE · 2D · 3D' : '2D · 3D'}
                  </span>
                  <span className="home__index-count">{subj.topics.length}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/handbooks" className="home__index-footer">
            <span className="home__index-footer-label">
              <BookOpenIcon size={16} />
              <span>
                {t('Reference Handbooks', 'คลังเอกสารสรุป PDF')} ({handbooksSummary.totalVolumes})
              </span>
            </span>
            <ArrowRightIcon size={16} />
          </Link>
        </aside>
      </section>

      <section className="home__subjects" aria-labelledby="subjects-heading">
        <div className="home__section-head">
          <h2 id="subjects-heading" className="section-title">
            {t('Subjects', 'รายวิชาทั้งหมด')}
          </h2>
          <span className="home__section-meta">
            {localizedSubjects.length} {t('disciplines', 'หมวดวิชา')}
          </span>
        </div>
        <div className="home__grid">
          {localizedSubjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>
    </div>
  );
}
