import { useMemo, useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import './GuidedLesson.css';

function toSvgDataUrl(svgString) {
  if (!svgString || typeof svgString !== 'string') return null;
  try {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  } catch {
    return null;
  }
}

export default function GuidedLesson({ lesson }) {
  const { lang, t } = useLanguage();
  const [zoomed, setZoomed] = useState(false);

  const data = lang === 'th' ? lesson?.th || lesson?.en : lesson?.en || lesson?.th;
  const fallbackUrl = useMemo(
    () => toSvgDataUrl(lesson?.visualSpec?.fallbackSvg),
    [lesson?.visualSpec?.fallbackSvg]
  );

  if (!lesson || !data) return null;

  const jumpToModel = (stepNum) => {
    const el = document.getElementById(`guided-model-${lesson.id}-${stepNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="gl">
      {/* 1. Hook + Learning Outcomes */}
      <section className="gl-card gl-card--hook">
        <p className="gl-eyebrow">{t('Guiding question', 'คำถามนำ')}</p>
        <p className="gl-hook">{data.hook}</p>
        {data.outcomes?.length > 0 && (
          <div className="gl-outcomes">
            <p className="gl-sublabel">{t('By the end of this page, you can:', 'เมื่ออ่านจบหน้านี้ คุณจะทำสิ่งต่อไปนี้ได้:')}</p>
            <ol className="gl-list gl-list--num">
              {data.outcomes.map((oc, i) => (
                <li key={i}>{oc}</li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {/* 2. Prerequisites */}
      {data.prerequisites?.length > 0 && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Before you start', 'ทบทวนก่อนเรียน')}</h3>
          <div className="gl-stack">
            {data.prerequisites.map((pr, i) => (
              <div key={i} className="gl-item">
                <p className="gl-q">{pr.question}</p>
                <details className="gl-details">
                  <summary>{t('Show quick explanation', 'เปิดดูคำอธิบายสั้น ๆ')}</summary>
                  <p className="gl-body">{pr.explanation}</p>
                </details>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Intuition + Glossary */}
      {(data.intuition?.length > 0 || data.glossary?.length > 0) && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Intuition & key terms', 'ภาพรวมและคำสำคัญ')}</h3>
          {data.intuition?.map((para, i) => (
            <p key={i} className="gl-body">{para}</p>
          ))}
          {data.glossary?.length > 0 && (
            <div className="gl-table-wrap">
              <table className="gl-table">
                <thead>
                  <tr>
                    <th>{t('Term / Symbol', 'คำศัพท์ / สัญลักษณ์')}</th>
                    <th>{t('Plain meaning', 'ความหมายแบบเข้าใจง่าย')}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.glossary.map((g, i) => (
                    <tr key={i}>
                      <td className="gl-term">{g.term}</td>
                      <td>{g.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* 4. Model (How it works) */}
      {data.model?.length > 0 && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('How it works (step by step)', 'ที่มาและเงื่อนไขทีละขั้น')}</h3>
          <div className="gl-stack">
            {data.model.map((sec, i) => (
              <article
                key={i}
                id={`guided-model-${lesson.id}-${i + 1}`}
                className="gl-model-step"
              >
                <div className="gl-model-head">
                  <span className="gl-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <h4 className="gl-h4">{String(sec.heading || "").replace(/^\d+\s*[·.]\s*/, "")}</h4>
                </div>
                {(Array.isArray(sec.body) ? sec.body : sec.body ? [sec.body] : []).map((p, pi) => (
                  <p key={pi} className="gl-body">{p}</p>
                ))}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. Visual Guide + Static Fallback SVG */}
      {(data.visual || fallbackUrl) && (
        <section className="gl-block">
          <div className="gl-row-head">
            <h3 className="gl-h3">{t('Diagram & visual guide', 'ภาพประกอบและแนวทางสังเกต')}</h3>
            {fallbackUrl && (
              <button
                type="button"
                className={`gl-zoom-btn ${zoomed ? 'gl-zoom-btn--active' : ''}`}
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
              >
                {zoomed ? t('Fit to screen', 'พอดีจอ') : t('Zoom 1:1', 'ขยายดูชัด')}
              </button>
            )}
          </div>
          {fallbackUrl && (
            <div className={`gl-svg-vp ${zoomed ? 'gl-svg-vp--zoomed' : ''}`}>
              <img
                src={fallbackUrl}
                alt={data.visual?.alt || data.title}
                className="gl-svg-img"
                decoding="async"
              />
            </div>
          )}
          {data.visual && (
            <div className="gl-visual-notes">
              {data.visual.axes && <p className="gl-meta-line"><strong>{t('Axes & units:', 'แกนและหน่วย:')}</strong> {data.visual.axes}</p>}
              {data.visual.controls && <p className="gl-meta-line"><strong>{t('What to adjust:', 'ตัวแปรที่ปรับได้:')}</strong> {data.visual.controls}</p>}
              {data.visual.predict && <p className="gl-meta-line"><strong>{t('Predict first:', 'ลองทายก่อนปรับ:')}</strong> {data.visual.predict}</p>}
              {data.visual.observe && <p className="gl-meta-line"><strong>{t('What to notice:', 'สิ่งที่ควรสังเกต:')}</strong> {data.visual.observe}</p>}
            </div>
          )}
        </section>
      )}

      {/* 6. Worked Examples */}
      {data.workedExamples?.length > 0 && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Worked examples', 'ตัวอย่างทีละขั้น')}</h3>
          <div className="gl-stack">
            {data.workedExamples.map((ex, i) => (
              <article key={i} className="gl-card">
                <p className="gl-eyebrow">{t(`Example ${i + 1}`, `ตัวอย่างที่ ${i + 1}`)}</p>
                <p className="gl-q">{ex.question}</p>
                {ex.steps?.length > 0 && (
                  <ol className="gl-list gl-list--num">
                    {ex.steps.map((st, si) => (
                      <li key={si}>{st}</li>
                    ))}
                  </ol>
                )}
                {ex.answer && (
                  <div className="gl-answer-box">
                    <strong>{t('Answer:', 'คำตอบ:')}</strong> {ex.answer}
                  </div>
                )}
                {ex.check && (
                  <p className="gl-check"><strong>{t('Reverse check:', 'ตรวจย้อนกลับ:')}</strong> {ex.check}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 7. Common Mistakes */}
      {data.pitfalls?.length > 0 && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Common mistakes', 'จุดพลาดที่พบบ่อย')}</h3>
          <div className="gl-grid-2">
            {data.pitfalls.map((pf, i) => (
              <article key={i} className="gl-pitfall">
                <p className="gl-pitfall-bad">{t('Mistake:', 'เข้าใจผิด:')} {pf.mistake}</p>
                <p className="gl-pitfall-fix">{t('Fix:', 'วิธีที่ถูก:')} {pf.correction}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 8. Practice (separate Hint & Solution toggles, answer hidden in Solution) */}
      {data.practice?.length > 0 && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Practice problems', 'ลองทำแบบฝึกหัด')}</h3>
          <div className="gl-stack">
            {data.practice.map((pr, i) => (
              <article key={i} className="gl-card">
                <div className="gl-pr-head">
                  <span className="gl-badge">{pr.level}</span>
                  <span className="gl-pr-num">{t(`Problem ${i + 1}`, `ข้อ ${i + 1}`)}</span>
                </div>
                <p className="gl-q">{pr.question}</p>
                <div className="gl-toggles">
                  {pr.hint && (
                    <details className="gl-details">
                      <summary>{t('Show hint', 'เปิดคำใบ้')}</summary>
                      <p className="gl-body">{pr.hint}</p>
                    </details>
                  )}
                  <details className="gl-details gl-details--sol">
                    <summary>{t('Show solution & answer', 'เปิดเฉลยและคำตอบ')}</summary>
                    {Array.isArray(pr.solution) && pr.solution.length > 0 ? (
                      <ol className="gl-list gl-list--num">
                        {pr.solution.map((s, si) => <li key={si}>{s}</li>)}
                      </ol>
                    ) : pr.solution ? (
                      <p className="gl-body">{pr.solution}</p>
                    ) : null}
                    {pr.answer && (
                      <p className="gl-answer-box"><strong>{t('Answer:', 'คำตอบ:')}</strong> {pr.answer}</p>
                    )}
                  </details>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 9. Recap + Exit Check */}
      {(data.recap?.length > 0 || data.exitCheck?.length > 0) && (
        <section className="gl-block">
          <h3 className="gl-h3">{t('Takeaways & check yourself', 'สรุปและเช็กความเข้าใจ')}</h3>
          {data.recap?.length > 0 && (
            <div className="gl-card gl-card--recap">
              <ul className="gl-list">
                {data.recap.map((rc, i) => <li key={i}>{rc}</li>)}
              </ul>
            </div>
          )}
          {data.exitCheck?.length > 0 && (
            <div className="gl-stack">
              {data.exitCheck.map((ec, i) => (
                <article key={i} className="gl-item">
                  <div className="gl-pr-head">
                    <span className="gl-badge">
                      {typeof ec.outcome === 'number' ? t(`Goal ${ec.outcome}`, `เป้าหมายที่ ${ec.outcome}`) : ec.outcome}
                    </span>
                    {typeof ec.review === 'number' ? (
                      <button
                        type="button"
                        className="gl-jump-btn"
                        onClick={() => jumpToModel(ec.review)}
                      >
                        {t(`Review step ${ec.review}`, `ย้อนอ่านข้อ ${ec.review}`)}
                      </button>
                    ) : ec.review ? (
                      <span className="gl-pr-num">{ec.review}</span>
                    ) : null}
                  </div>
                  <p className="gl-q">{ec.question}</p>
                  <div className="gl-toggles">
                    {ec.hint && (
                      <details className="gl-details">
                        <summary>{t('Show hint', 'เปิดคำใบ้')}</summary>
                        <p className="gl-body">{ec.hint}</p>
                      </details>
                    )}
                    <details className="gl-details gl-details--sol">
                      <summary>{t('Show answer', 'เปิดเฉลย')}</summary>
                      <p className="gl-body">{ec.solution}</p>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 10. Verification & Sources */}
      {(data.verification?.length > 0 || lesson.sources?.length > 0) && (
        <details className="gl-details gl-audit">
          <summary>{t('Verification notes & references', 'บันทึกการตรวจสอบและแหล่งอ้างอิง')}</summary>
          <div className="gl-audit-body">
            {data.verification?.length > 0 && (
              <>
                <p className="gl-sublabel">{t('Independent checks', 'การตรวจสอบซ้ำ')}</p>
                <ul className="gl-list">
                  {data.verification.map((v, i) => (
                    <li key={i}><strong>{v.item}:</strong> {v.method}</li>
                  ))}
                </ul>
              </>
            )}
            {lesson.sources?.length > 0 && (
              <>
                <p className="gl-sublabel">{t('References', 'แหล่งอ้างอิง')}</p>
                <ul className="gl-list">
                  {lesson.sources.map((src, i) => (
                    <li key={i}>
                      <a href={src.url} target="_blank" rel="noreferrer">{src.title}</a>
                      {src.scope ? ` — ${src.scope}` : ''}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
