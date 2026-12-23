import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import SubjectIcon from './SubjectIcon.jsx';
import { ArrowRightIcon } from '../Icons/UiIcons.jsx';
import './SubjectCard.css';

// How many topic chips to preview on the Home card.
const PREVIEW_COUNT = 4;

export default function SubjectCard({ subject }) {
  const { t } = useLanguage();
  const { getSubjectAccent } = useTheme();
  const { id, title, description, icon, accent, topics } = subject;
  const preview = topics.slice(0, PREVIEW_COUNT);
  const remaining = topics.length - preview.length;

  return (
    <Link
      className="subject-card"
      to={`/subjects/${id}`}
      style={{ '--accent': getSubjectAccent(id, accent) }}
      aria-label={`Open ${title}`}
    >
      <div className="subject-card__top">
        <div className="subject-card__icon">
          <SubjectIcon name={icon} size={18} />
        </div>
        <span className="subject-card__count">
          {topics.length} {t(topics.length === 1 ? 'topic' : 'topics', 'บทเรียน')}
        </span>
      </div>

      <h3 className="subject-card__title">{title}</h3>
      <p className="subject-card__description">{description}</p>

      <ul className="subject-card__topics">
        {preview.map((topic) => (
          <li key={topic.id}>{topic.title}</li>
        ))}
        {remaining > 0 && (
          <li className="subject-card__more">
            +{remaining} {t('more', 'เพิ่มเติม')}
          </li>
        )}
      </ul>

      <span className="subject-card__cta">
        <span>{t('Open subject', 'เข้าสู่บทเรียน')}</span>
        <ArrowRightIcon size={16} className="subject-card__arrow" />
      </span>
    </Link>
  );
}
