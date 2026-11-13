import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import {
  AlertTriangleIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  PlayIcon,
  SearchIcon,
  TerminalIcon,
  XIcon,
} from '../Icons/UiIcons.jsx';
import './CodeSyntaxInspector.css';

/**
 * CodeSyntaxInspector renders a comprehensive code-based syntax breakdown.
 * Explains how programming syntax works under the hood (compiler/runtime mechanics),
 * step-by-step rules to program following the syntax, token breakdowns, and common pitfalls.
 */
export default function CodeSyntaxInspector({ syntaxItem, index, onLoadToIDE }) {
  const { t } = useLanguage();
  const [copiedPattern, setCopiedPattern] = useState(false);
  const [copiedExample, setCopiedExample] = useState(false);
  const [selectedToken, setSelectedToken] = useState(null);

  if (!syntaxItem) return null;

  const {
    title = t('Syntax Specification', 'ข้อกำหนดไวยากรณ์ (Syntax Specification)'),
    tag,
    language = 'c',
    syntax = '',
    howItWorks = [],
    howToProgram = [],
    tokens = [],
    pitfalls = [],
    codeExample = '',
    expectedOutput = '',
  } = syntaxItem;

  const handleCopyPattern = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedPattern(true);
    setTimeout(() => setCopiedPattern(false), 2000);
  };

  const handleCopyExample = (text) => {
    navigator.clipboard?.writeText(text);
    setCopiedExample(true);
    setTimeout(() => setCopiedExample(false), 2000);
  };

  const workItems = Array.isArray(howItWorks) ? howItWorks : [howItWorks].filter(Boolean);
  const progItems = Array.isArray(howToProgram) ? howToProgram : [howToProgram].filter(Boolean);
  const pitfallItems = Array.isArray(pitfalls) ? pitfalls : [pitfalls].filter(Boolean);

  return (
    <article className="syntax-card">
      {/* Header */}
      <header className="syntax-card__header">
        <div className="syntax-card__title-row">
          <span className="syntax-card__badge">
            {t('Syntax', 'ไวยากรณ์')} {String(index != null ? index + 1 : 1).padStart(2, '0')}
          </span>
          <h3 className="syntax-card__title">{title}</h3>
        </div>
        <div className="syntax-card__tags">
          {tag && <span className="syntax-card__tag">{tag}</span>}
          <span className="syntax-card__lang-badge">{language.toUpperCase()}</span>
        </div>
      </header>

      {/* Syntax Specification Box */}
      <div className="syntax-card__pattern-box">
        <div className="syntax-card__pattern-header">
          <span className="syntax-card__pattern-label">
            {t('Grammar / Syntax pattern', 'รูปแบบไวยากรณ์ (Grammar / Syntax Pattern)')}
          </span>
          <button
            type="button"
            className="syntax-card__copy-btn"
            onClick={() => handleCopyPattern(syntax)}
            title="Copy syntax template"
          >
            {copiedPattern ? (
              <>
                <CheckIcon size={13} />
                <span>{t('Copied', 'คัดลอกแล้ว')}</span>
              </>
            ) : (
              <>
                <CopyIcon size={13} />
                <span>{t('Copy pattern', 'คัดลอกรูปแบบ')}</span>
              </>
            )}
          </button>
        </div>
        <pre className="syntax-card__code">
          <code>{syntax}</code>
        </pre>
      </div>

      {/* Two-Column Deep Dive: Under-the-Hood Mechanics vs How to Program */}
      <div className="syntax-card__breakdown-grid">
        {/* Column 1: How Does This Syntax Work */}
        <section className="syntax-panel syntax-panel--mechanics">
          <h4 className="syntax-panel__heading">
            <CpuIcon size={15} />
            <span>{t('How this syntax works', 'ไวยากรณ์นี้ทำงานอย่างไรเบื้องหลัง')}</span>
          </h4>
          <p className="syntax-panel__subtext">
            {t(
              'Compiler translation, machine execution, memory allocation, and runtime semantics.',
              'การแปลภาษาของคอมไพเลอร์ การทำงานระดับเครื่อง การจัดสรรหน่วยความจำ และความหมายขณะรัน'
            )}
          </p>
          <ul className="syntax-panel__list">
            {workItems.map((item, i) => (
              <li key={i} className="syntax-panel__list-item">
                <span className="syntax-panel__bullet" aria-hidden="true">›</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Column 2: How to Program Following This Syntax */}
        <section className="syntax-panel syntax-panel--programming">
          <h4 className="syntax-panel__heading">
            <CodeIcon size={15} />
            <span>{t('How to program following this syntax', 'ขั้นตอนการเขียนโปรแกรมตามไวยากรณ์นี้')}</span>
          </h4>
          <p className="syntax-panel__subtext">
            {t(
              'Step-by-step programming guidelines, declaration rules, and standard idioms.',
              'แนวทางการเขียนโปรแกรมทีละขั้นตอน กฎการประกาศตัวแปร และรูปแบบมาตรฐาน'
            )}
          </p>
          <ol className="syntax-panel__ordered-list">
            {progItems.map((item, i) => (
              <li key={i} className="syntax-panel__ordered-item">
                <span className="syntax-panel__step-num">{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Token Anatomy Breakdown */}
      {tokens.length > 0 && (
        <section className="syntax-card__tokens-section">
          <div className="syntax-card__tokens-header">
            <h4 className="syntax-card__tokens-title">
              <SearchIcon size={15} />
              <span>{t('Syntax anatomy & token breakdown', 'การแยกส่วนประกอบโค้ดและโทเคน (Token Breakdown)')}</span>
              <span className="syntax-card__tokens-count">
                {t(`${tokens.length} elements`, `${tokens.length} ส่วนประกอบ`)}
              </span>
            </h4>
            <span className="syntax-card__tokens-hint">
              {t('Select any token to inspect constraints', 'เลือกโทเคนเพื่อดูข้อกำหนด')}
            </span>
          </div>

          <div className="syntax-card__tokens-grid">
            {tokens.map((tok, idx) => {
              const isSelected = selectedToken === (tok.token || idx);
              return (
                <div
                  key={idx}
                  className={`token-card ${isSelected ? 'token-card--active' : ''}`}
                  onClick={() => setSelectedToken(isSelected ? null : tok.token || idx)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                >
                  <div className="token-card__top">
                    <code className="token-card__code">{tok.token}</code>
                    <span className="token-card__role">{tok.role}</span>
                  </div>
                  <p className="token-card__desc">{tok.description}</p>
                  {tok.rules && (
                    <div className="token-card__rules">
                      <span className="token-card__rule-label">
                        {t('Valid rules', 'กฎการใช้งานที่ถูกต้อง')} ·{' '}
                      </span>
                      {tok.rules}
                    </div>
                  )}
                  {tok.pitfall && (
                    <div className="token-card__pitfall">
                      <span className="token-card__pitfall-label">
                        <AlertTriangleIcon size={13} />
                        <span>{t('Watch out', 'ข้อควรระวัง')} ·</span>
                      </span>{' '}
                      {tok.pitfall}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Common Pitfalls & Antipatterns */}
      {pitfallItems.length > 0 && (
        <section className="syntax-card__pitfalls">
          <h4 className="syntax-card__pitfalls-title">
            <AlertTriangleIcon size={15} />
            <span>
              {t(
                'Common mistakes & undefined behaviors to avoid',
                'ข้อผิดพลาดที่พบบ่อยและพฤติกรรมไม่นิยามที่ควรหลีกเลี่ยง'
              )}
            </span>
          </h4>
          <ul className="syntax-card__pitfalls-list">
            {pitfallItems.map((p, i) => (
              <li key={i} className="syntax-card__pitfall-item">
                <span className="syntax-card__pitfall-icon" aria-hidden="true">
                  <XIcon size={13} />
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Working Code Example & IDE Action */}
      {codeExample && (
        <section className="syntax-card__example">
          <div className="syntax-card__example-header">
            <span className="syntax-card__example-badge">
              <TerminalIcon size={14} />
              <span>{t('Verified code example', 'ตัวอย่างโค้ดที่ใช้งานได้จริง')}</span>
            </span>
            <div className="syntax-card__example-actions">
              {onLoadToIDE && (
                <button
                  type="button"
                  className="syntax-card__ide-btn"
                  onClick={() => onLoadToIDE(codeExample)}
                  title="Load this code snippet into the Interactive IDE"
                >
                  <PlayIcon size={13} />
                  <span>{t('Open in IDE', 'เปิดใน IDE')}</span>
                </button>
              )}
              <button
                type="button"
                className="syntax-card__example-copy-btn"
                onClick={() => handleCopyExample(codeExample)}
              >
                {copiedExample ? (
                  <>
                    <CheckIcon size={13} />
                    <span>{t('Copied', 'คัดลอกแล้ว')}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon size={13} />
                    <span>{t('Copy example', 'คัดลอกตัวอย่าง')}</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <pre className="syntax-card__example-code">
            <code>{codeExample}</code>
          </pre>
          {expectedOutput && (
            <div className="syntax-card__example-output">
              <span className="syntax-card__output-label">
                {t('Expected output', 'ผลลัพธ์ที่คาดหวัง')}
              </span>
              <pre className="syntax-card__output-text">
                <code>{expectedOutput}</code>
              </pre>
            </div>
          )}
        </section>
      )}
    </article>
  );
}
