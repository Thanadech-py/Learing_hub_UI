import { useState } from 'react';
import { useLanguage } from '../../../i18n/LanguageContext.jsx';
import Math2DiagramViz from './Math2DiagramViz.jsx';
import './Math2InteractiveViz.css';

/**
 * Shared wrapper showing the live Interactive Lab (default) alongside
 * the verified static reference SVG graph in a secondary tab.
 */
export default function Math2LabWrapper({
  InteractiveComponent,
  svgUrl,
  badgeEn,
  badgeTh,
  titleEn,
  titleTh,
  captionEn,
  captionTh,
  formula,
}) {
  const { t } = useLanguage();
  const [mode, setMode] = useState('interactive');

  return (
    <div className="m2-lab">
      <div className="m2-lab__top">
        <div className="m2-lab__tabs" role="tablist" aria-label={t('Visualization mode', 'โหมดภาพประกอบ')}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'interactive'}
            className={`m2-lab__tab ${mode === 'interactive' ? 'm2-lab__tab--active' : ''}`}
            onClick={() => setMode('interactive')}
          >
            {t('Interactive Lab', 'ห้องทดลองโต้ตอบ')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'reference'}
            className={`m2-lab__tab ${mode === 'reference' ? 'm2-lab__tab--active' : ''}`}
            onClick={() => setMode('reference')}
          >
            {t('Reference Diagram', 'กราฟอ้างอิง')}
          </button>
        </div>
        <span className="m2-lab__badge">{t(badgeEn, badgeTh)}</span>
      </div>

      {mode === 'interactive' ? (
        <InteractiveComponent />
      ) : (
        <Math2DiagramViz
          svgUrl={svgUrl}
          badgeEn={badgeEn}
          badgeTh={badgeTh}
          titleEn={titleEn}
          titleTh={titleTh}
          captionEn={captionEn}
          captionTh={captionTh}
          formula={formula}
        />
      )}
    </div>
  );
}
