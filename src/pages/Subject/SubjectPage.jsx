import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import SubjectIcon from '../../components/SubjectCard/SubjectIcon.jsx';
import TopicCard from '../../components/TopicCard/TopicCard.jsx';
import { getSubjectById } from '../../data/subjects/index.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import { localizeSubject } from '../../i18n/thaiTranslations.js';
import NotFound from '../NotFound/NotFound.jsx';
import './SubjectPage.css';

export default function SubjectPage() {
  const { subjectId } = useParams();
  const { lang, t } = useLanguage();
  const { getSubjectAccent } = useTheme();
  const rawSubject = getSubjectById(subjectId);
  const subject = localizeSubject(rawSubject, lang);

  useEffect(() => {
    document.title = subject
      ? `${subject.title} · Learning Space`
      : 'Not found · Learning Space';
    return () => {
      document.title = 'Learning Space';
    };
  }, [subject]);

  if (!subject) {
    return <NotFound />;
  }

  const { title, description, icon, accent, topics } = subject;
  const hasGroups = topics.some((tp) => tp.group);
  const groupedSections = hasGroups
    ? (() => {
        const sections = [];
        let cursor = 0;
        for (const tp of topics) {
          const last = sections[sections.length - 1];
          if (!last || last.group !== tp.group) {
            sections.push({ group: tp.group || "other", startIndex: cursor, items: [tp] });
          } else {
            last.items.push(tp);
          }
          cursor += 1;
        }
        return sections;
      })()
    : null;
  const formatGroupTitle = (group, startIndex, count) => {
    const range = `${String(startIndex + 1).padStart(2, "0")}–${String(startIndex + count).padStart(2, "0")}`;
    if (group === "statics") return t(`Part 1 · Statics (${range})`, `ส่วนที่ 1 · สถิตยศาสตร์ (Statics ${range})`);
    if (group === "dynamics") return t(`Part 2 · Dynamics (${range})`, `ส่วนที่ 2 · พลศาสตร์ (Dynamics ${range})`);
    if (group === "math-1") return t(`Mathematics I · Foundation & Calculus (${range})`, `คณิตศาสตร์ I · พื้นฐานและแคลคูลัส (${range})`);
    if (group === "math-2-midterm") return t(`040283112 Engineering Math II · Pre-Midterm (${range})`, `040283112 คณิตศาสตร์วิศวกรรม II · ก่อนกลางภาค (${range})`);
    if (group === "math-2-post") return t(`040283112 Engineering Math II · Post-Midterm (${range})`, `040283112 คณิตศาสตร์วิศวกรรม II · หลังกลางภาค (${range})`);
    if (group === "physics-1") return t(`Physics I · Mechanics, Waves, Fluids & Thermo (${range})`, `ฟิสิกส์ I · กลศาสตร์ คลื่น ของไหล และอุณหพลศาสตร์ (${range})`);
    if (group === "physics-2") return t(`Physics II · Electricity, Magnetism & Circuits (${range})`, `ฟิสิกส์ II · ไฟฟ้า แม่เหล็ก และวงจร (${range})`);
    return t(`Chapters (${range})`, `บทเรียน (${range})`);
  };

  return (
    <div className="subject-page" style={{ '--accent': getSubjectAccent(subject.id, accent) }}>
      <nav className="subject-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">{t('Home', 'หน้าหลัก')}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>

      <section className="subject-page__hero">
        <div className="subject-page__icon">
          <SubjectIcon name={icon} size={24} />
        </div>
        <div className="subject-page__hero-body">
          <p className="eyebrow">
            {t('Subject', 'หมวดวิชา')} · {topics.length}{' '}
            {t(topics.length === 1 ? 'topic' : 'topics', 'บทเรียน')}
          </p>
          <h1 className="subject-page__title">{title}</h1>
          <p className="subject-page__description">{description}</p>
        </div>
      </section>

      <section aria-labelledby="topics-heading" className="subject-page__topics">
        <div className="subject-page__topics-head">
          <h2 id="topics-heading" className="section-title">
            {t('Topics', 'บทเรียนในรายวิชานี้')}
          </h2>
          <span className="subject-page__count">
            {topics.length} {t('entries', 'หัวข้อ')}
          </span>
        </div>

        {topics.length > 0 ? (
          groupedSections ? (
            <div className="subject-page__groups">
              {groupedSections.map((sec) => (
                <div key={sec.group} className="subject-page__group">
                  <div className="subject-page__group-head">
                    <h3 className="subject-page__group-title">
                      {formatGroupTitle(sec.group, sec.startIndex, sec.items.length)}
                    </h3>
                    <span className="subject-page__count">
                      {sec.items.length} {t(sec.items.length === 1 ? "chapter" : "chapters", "บท")}
                    </span>
                  </div>
                  <ol className="subject-page__list">
                    {sec.items.map((topic, offset) => (
                      <li key={topic.id}>
                        <TopicCard topic={topic} index={sec.startIndex + offset} subjectId={subject.id} />
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          ) : (
            <ol className="subject-page__list">
              {topics.map((topic, index) => (
                <li key={topic.id}>
                  <TopicCard topic={topic} index={index} subjectId={subject.id} />
                </li>
              ))}
            </ol>
          )
        ) : (
          <p className="subject-page__empty">
            {t('No topics yet.', 'ยังไม่มีบทเรียนในขณะนี้')}
          </p>
        )}
      </section>
    </div>
  );
}
