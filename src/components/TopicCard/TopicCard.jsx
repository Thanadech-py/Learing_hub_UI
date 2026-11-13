import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { formatLevelBadge } from '../../i18n/thaiTranslations.js';
import { ArrowRightIcon, WrenchIcon } from '../Icons/UiIcons.jsx';
import './TopicCard.css';

/**
 * One topic row on a subject page.
 * Clicking navigates to the dedicated topic page with explanations and interactive visualizations.
 */
export default function TopicCard({ topic, index, subjectId = 'physics' }) {
  const { lang, t } = useLanguage();
  const { id, title, description, level, inDevelopment, status } = topic;
  const number = String(index + 1).padStart(2, '0');
  const levelClass = level ? `topic-card__level--${level.toLowerCase().replace(/\s+/g, '-')}` : '';

  return (
    <Link
      to={`/subjects/${subjectId}/${id}`}
      className={`topic-card ${inDevelopment ? 'topic-card--in-dev' : ''}`}
      aria-label={`Open topic: ${title}${inDevelopment ? ' (In Development)' : ''}`}
    >
      <span className="topic-card__number" aria-hidden="true">
        {number}
      </span>

      <div className="topic-card__body">
        <div className="topic-card__header">
          <h3 className="topic-card__title">{title}</h3>
          {inDevelopment ? (
            <span className="topic-card__dev-badge">
              <WrenchIcon size={12} />
              <span>{t(status || 'In Development', 'กำลังพัฒนา')}</span>
            </span>
          ) : (
            level && (
              <span className={`topic-card__level ${levelClass}`}>
                <span className="topic-card__level-dot" aria-hidden="true" />
                <span>{formatLevelBadge(level, lang)}</span>
              </span>
            )
          )}
        </div>
        {description && <p className="topic-card__description">{description}</p>}
      </div>

      <div className="topic-card__action" aria-hidden="true">
        <span>
          {inDevelopment
            ? t('Draft', 'กำลังพัฒนา')
            : t('Open', 'เปิด')}
        </span>
        <ArrowRightIcon size={16} className="topic-card__arrow" />
      </div>
    </Link>
  );
}
