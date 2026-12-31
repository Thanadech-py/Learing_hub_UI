import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import './Math2DiagramViz.css';

/**
 * Responsive, theme-compatible vector graph viewer for
 * 040283112 Engineering Mathematics II (01.svg - 15.svg).
 */
export default function Math2DiagramViz({
  svgUrl,
  alt,
  captionEn,
  captionTh,
  formula,
  badgeEn,
  badgeTh,
  titleEn,
  titleTh,
}) {
  const { t } = useLanguage();
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="m2-diag">
      <div className="m2-diag__head">
        <div className="m2-diag__meta">
          <span className="m2-diag__badge">{t(badgeEn, badgeTh)}</span>
          <span className="m2-diag__title">{t(titleEn, titleTh)}</span>
        </div>
        <button
          type="button"
          className={`m2-diag__zoom-btn ${zoomed ? 'm2-diag__zoom-btn--active' : ''}`}
          onClick={() => setZoomed((z) => !z)}
          aria-pressed={zoomed}
        >
          {zoomed
            ? t('Fit to screen', 'พอดีหน้าจอ')
            : t('Zoom 1:1', 'ขยายดูชัด')}
        </button>
      </div>

      <div className={`m2-diag__viewport ${zoomed ? 'm2-diag__viewport--zoomed' : ''}`}>
        <div className="m2-diag__canvas">
          <img
            src={svgUrl}
            alt={alt || t(titleEn, titleTh)}
            className="m2-diag__img"
            decoding="async"
          />
        </div>
      </div>

      <p className="m2-diag__hint">
        {zoomed
          ? t('Scroll horizontally to inspect graph labels.', 'เลื่อนซ้าย-ขวาเพื่ออ่านป้ายกำกับบนกราฟให้ชัดเจน')
          : t('Tip: On small screens, tap "Zoom 1:1" for larger labels.', 'คำแนะนำ: บนหน้าจอมือถือ กด "ขยายดูชัด" เพื่ออ่านตัวเลขบนกราฟได้ใหญ่ขึ้น')}
      </p>

      {(captionEn || captionTh) && (
        <p className="m2-diag__caption">{t(captionEn, captionTh)}</p>
      )}

      {formula && (
        <div className="m2-diag__formula-bar">
          <span className="m2-diag__formula-label">{t('Key relation', 'สูตรหลัก')}</span>
          <span className="m2-diag__formula-text">{formula}</span>
        </div>
      )}
    </div>
  );
}
