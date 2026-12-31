import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './MaterialsDiagramViz.css';

/**
 * Clean, responsive, theme-compatible vector diagram viewer for
 * 010243110 Materials and Manufacturing Technology (01.svg - 17.svg).
 */
export default function MaterialsDiagramViz({
  svgUrl,
  alt,
  captionEn,
  captionTh,
  formula,
  badgeEn,
  badgeTh,
  titleEn,
  titleTh,
  compact = false,
}) {
  const { t } = useLanguage();
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className={`mat-diag ${compact ? 'mat-diag--compact' : ''}`}>
      <div className="mat-diag__head">
        <div className="mat-diag__meta">
          <span className="mat-diag__badge">{t(badgeEn, badgeTh)}</span>
          <span className="mat-diag__title">{t(titleEn, titleTh)}</span>
        </div>
        <button
          type="button"
          className={`mat-diag__zoom-btn ${zoomed ? 'mat-diag__zoom-btn--active' : ''}`}
          onClick={() => setZoomed((z) => !z)}
          aria-pressed={zoomed}
        >
          {zoomed
            ? t('Fit to screen', 'พอดีหน้าจอ')
            : t('Zoom 1:1', 'ขยายดูชัด')}
        </button>
      </div>

      <div className="mat-diag__notice" role="note">
        <span className="mat-diag__notice-dot" aria-hidden="true" />
        <span>
          {t(
            'Conceptual vector diagram · Numerical examples in this lesson are hypothetical for learning only.',
            'แผนภาพประกอบความเข้าใจ · ตัวเลขตัวอย่างในบทเรียนเป็นโจทย์สมมติเพื่อการศึกษาเท่านั้น'
          )}
        </span>
      </div>

      <div
        className={`mat-diag__viewport ${zoomed ? 'mat-diag__viewport--zoomed' : ''}`}
      >
        <div className="mat-diag__canvas">
          <img
            src={svgUrl}
            alt={alt || t(titleEn, titleTh)}
            className="mat-diag__img"
            decoding="async"
          />
        </div>
      </div>

      <p className="mat-diag__swipe-hint">
        {zoomed
          ? t('Swipe or scroll horizontally to inspect labels.', 'เลื่อนซ้าย-ขวาเพื่อดูรายละเอียดและป้ายกำกับให้ชัดเจน')
          : t('Tip: On small screens, tap "Zoom 1:1" for larger labels.', 'คำแนะนำ: บนหน้าจอมือถือ กด "ขยายดูชัด" เพื่ออ่านข้อความในภาพได้ใหญ่ขึ้น')}
      </p>

      {(captionEn || captionTh) && (
        <p className="mat-diag__caption">{t(captionEn, captionTh)}</p>
      )}

      {formula && (
        <div className="mat-diag__formula-bar">
          <span className="mat-diag__formula-label">
            {t('Key relation', 'สูตรหลัก')}
          </span>
          <span className="mat-diag__formula-text">{formula}</span>
        </div>
      )}
    </div>
  );
}
