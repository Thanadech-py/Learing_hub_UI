import { useState } from 'react';
import { Link } from 'react-router-dom';
import { C_HANDBOOK_PARTS, C_HANDBOOK_DOCS } from '../../data/comProgTopics/cHandbookDocs.js';
import { PY_HANDBOOK_PARTS, PY_HANDBOOK_DOCS } from '../../data/comProgTopics/pyHandbookDocs.js';
import CodeSyntaxInspector from '../CodeSyntaxInspector/CodeSyntaxInspector.jsx';
import MarkdownReader from '../MarkdownReader/MarkdownReader.jsx';
import TopicDownloadBtn from '../TopicDownloadBtn/TopicDownloadBtn.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  CpuIcon,
  InfoIcon,
  LightbulbIcon,
  PlayIcon,
  SearchIcon,
  TerminalIcon,
  ZapIcon,
} from '../Icons/UiIcons.jsx';
import './ComProgDocView.css';

/**
 * Helper: renders inline backtick `code` segments as styled <code> spans.
 */
function renderInlineCode(text) {
  if (!text || typeof text !== 'string') return text;
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="w3doc-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/**
 * Renders visual diagrams derived from CLI_WS/source lecture slides.
 */
function LectureDiagram({ diagram }) {
  if (!diagram) return null;

  if (diagram.type === 'memory-cells') {
    return (
      <div className="w3doc-diagram">
        <div className="w3doc-diagram__header">
          <span className="w3doc-diagram__title">
            <BookOpenIcon size={15} />
            <span>{diagram.title}</span>
          </span>
          <span className="w3doc-diagram__badge">Hardware Byte Cells</span>
        </div>
        <div className="w3doc-mem-grid">
          {diagram.cells.map((cell, i) => (
            <div key={i} className="w3doc-mem-cell">
              <span className="w3doc-mem-cell__addr">{cell.addr}</span>
              <strong className="w3doc-mem-cell__val">{cell.val}</strong>
              <span className="w3doc-mem-cell__type">{cell.type}</span>
              <span className="w3doc-mem-cell__note">{cell.note}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'ipo-flowchart') {
    return (
      <div className="w3doc-diagram">
        <div className="w3doc-diagram__header">
          <span className="w3doc-diagram__title">
            <BookOpenIcon size={15} />
            <span>{diagram.title}</span>
          </span>
          <span className="w3doc-diagram__badge">IPO & ANSI Flowchart</span>
        </div>
        <div className="w3doc-ipo-grid">
          {diagram.ipoExamples.map((ex, i) => (
            <div key={i} className="w3doc-ipo-card">
              <div className="w3doc-ipo-card__title">{ex.name}</div>
              <div className="w3doc-ipo-steps">
                <div className="w3doc-ipo-step w3doc-ipo-step--in">
                  <span>1. Input</span>
                  <strong>{ex.input}</strong>
                </div>
                <span className="w3doc-ipo-arrow" aria-hidden="true">
                  <ArrowRightIcon size={14} />
                </span>
                <div className="w3doc-ipo-step w3doc-ipo-step--proc">
                  <span>2. Process</span>
                  <strong>{ex.process}</strong>
                </div>
                <span className="w3doc-ipo-arrow" aria-hidden="true">
                  <ArrowRightIcon size={14} />
                </span>
                <div className="w3doc-ipo-step w3doc-ipo-step--out">
                  <span>3. Output</span>
                  <strong>{ex.output}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w3doc-flowchart-symbols">
          {diagram.symbols.map((sym, i) => (
            <div key={i} className="w3doc-symbol-row">
              <span className="w3doc-symbol-shape">{sym.shape}</span>
              <span className="w3doc-symbol-desc">{renderInlineCode(sym.meaning)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'string-cells') {
    return (
      <div className="w3doc-diagram">
        <div className="w3doc-diagram__header">
          <span className="w3doc-diagram__title">
            <BookOpenIcon size={15} />
            <span>{diagram.title}</span>
          </span>
          <span className="w3doc-diagram__badge">Null-Terminated Char Array</span>
        </div>
        <div className="w3doc-string-arrays">
          {diagram.arrays.map((arr, i) => (
            <div key={i} className="w3doc-string-row">
              <code className="w3doc-string-row__label">{arr.name}</code>
              <div className="w3doc-string-boxes">
                {arr.cells.map((ch, idx) => {
                  const isNull = ch === '\\0';
                  return (
                    <div
                      key={idx}
                      className={`w3doc-char-box ${isNull ? 'w3doc-char-box--null' : ''}`}
                    >
                      <span className="w3doc-char-box__idx">[{idx}]</span>
                      <strong className="w3doc-char-box__ch">{ch}</strong>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagram.type === 'py-references') {
    return (
      <div className="w3doc-diagram">
        <div className="w3doc-diagram__header">
          <span className="w3doc-diagram__title">
            <BookOpenIcon size={15} />
            <span>{diagram.title}</span>
          </span>
          <span className="w3doc-diagram__badge">Name → Heap PyObject</span>
        </div>
        <div className="w3doc-pyref-list">
          {diagram.bindings.map((b, i) => (
            <div key={i} className="w3doc-pyref-row">
              <div className="w3doc-pyref-name">
                <span>Variable name</span>
                <code>{b.varName}</code>
              </div>
              <span className="w3doc-pyref-arrow">{b.arrow}</span>
              <div className="w3doc-pyref-obj">
                <span className="w3doc-pyref-obj__meta">
                  type: <strong>{b.objType}</strong> · id: <code>{b.objId}</code>
                </span>
                <strong className="w3doc-pyref-obj__val">{b.objVal}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

/**
 * Tutorial & Handbook Documentation View for C Programming & Python Programming.
 */
export default function ComProgDocView({
  subjectId,
  topicId,
  rawTopicData,
  activeSubPage,
  isTopicHomePage,
  subCurrentIndex,
  prevSubPage,
  nextSubPage,
  syntaxItems = [],
  onTryCodeInIDE,
  renderInteractiveLab,
}) {
  const { t, isThai } = useLanguage();
  const [copiedId, setCopiedId] = useState(null);
  const [showChapterMenu, setShowChapterMenu] = useState(true);

  const isPython = topicId === 'py-programming';
  const partsList = isPython ? PY_HANDBOOK_PARTS : C_HANDBOOK_PARTS;
  const docsMap = isPython ? PY_HANDBOOK_DOCS : C_HANDBOOK_DOCS;

  const activeSubId = activeSubPage?.id || 'foundations';
  const docEntry = docsMap[activeSubId] || docsMap.foundations;
  const subPages = rawTopicData?.subPages || [];

  const handleCopy = (code, id) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const scrollToSection = (elementId) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getSubPageUrl = (spId, idx) =>
    idx === 0
      ? `/subjects/${subjectId}/${topicId}`
      : `/subjects/${subjectId}/${topicId}/${spId}`;

  const prevUrl = prevSubPage
    ? getSubPageUrl(prevSubPage.id, subCurrentIndex - 1)
    : `/subjects/${subjectId}`;
  const nextUrl = nextSubPage
    ? getSubPageUrl(nextSubPage.id, subCurrentIndex + 1)
    : null;

  return (
    <div className="w3doc-shell">
      {/* Left Tutorial Chapter Sidebar */}
      <aside className={`w3doc-sidebar ${showChapterMenu ? 'w3doc-sidebar--open' : 'w3doc-sidebar--collapsed'}`}>
        <div className="w3doc-sidebar__top">
          <div className="w3doc-sidebar__brand">
            <span className="w3doc-sidebar__lang-icon" aria-hidden="true">
              {isPython ? <TerminalIcon size={18} /> : <CpuIcon size={18} />}
            </span>
            <div>
              <h2 className="w3doc-sidebar__title">{rawTopicData.title}</h2>
              <span className="w3doc-sidebar__sub">
                {isPython
                  ? t('Python 3.12 Tutorial & Reference', 'บทเรียนและคู่มืออ้างอิง Python 3.12')
                  : t('ISO C99/C11 Tutorial & Reference', 'บทเรียนและคู่มืออ้างอิง ISO C99/C11')}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="w3doc-sidebar__toggle"
            onClick={() => setShowChapterMenu((v) => !v)}
            title={showChapterMenu ? 'Collapse tutorial chapters' : 'Expand tutorial chapters'}
            aria-label={showChapterMenu ? 'Collapse tutorial chapters' : 'Expand tutorial chapters'}
          >
            {showChapterMenu ? <ChevronLeftIcon size={14} /> : <ChevronRightIcon size={14} />}
          </button>
        </div>

        {showChapterMenu && (
          <nav className="w3doc-sidebar__nav" aria-label="Tutorial chapters">
            {partsList.map((group, gIdx) => (
              <div key={gIdx} className="w3doc-part-group">
                <div className="w3doc-part-heading">{group.part}</div>
                <ul className="w3doc-chapter-list">
                  {group.chapters.map((chId) => {
                    const spIdx = subPages.findIndex((s) => s.id === chId);
                    const sp = subPages[spIdx];
                    if (!sp) return null;
                    const isActive =
                      (isTopicHomePage && spIdx === 0) || activeSubPage?.id === sp.id;
                    return (
                      <li key={sp.id}>
                        <Link
                          to={getSubPageUrl(sp.id, spIdx)}
                          className={`w3doc-chapter-link ${isActive ? 'w3doc-chapter-link--active' : ''}`}
                        >
                          <span className="w3doc-chapter-link__num">
                            {String(spIdx + 1).padStart(2, '0')}
                          </span>
                          <span className="w3doc-chapter-link__text">{sp.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </aside>

      {/* Main Documentation Article & Interactive IDE Column */}
      <div className="w3doc-main">
        {/* Top Navigation Bar */}
        <div className="w3doc-nav-bar">
          <Link to={prevUrl} className="w3doc-nav-btn w3doc-nav-btn--prev">
            <ChevronLeftIcon size={15} />
            <span>
              {prevSubPage
                ? `${t('Prev', 'ก่อนหน้า')}: ${prevSubPage.title}`
                : t('Back to Com-Prog', 'กลับสู่การเขียนโปรแกรม')}
            </span>
          </Link>

          <div className="w3doc-nav-meta">
            <span className="w3doc-nav-meta__pill">
              {t(`Chapter ${subCurrentIndex + 1} of ${subPages.length}`, `บทที่ ${subCurrentIndex + 1} จาก ${subPages.length}`)}
            </span>
            {!showChapterMenu && (
              <button
                type="button"
                className="w3doc-show-chapters-btn"
                onClick={() => setShowChapterMenu(true)}
              >
                <BookOpenIcon size={14} />
                <span>{t('Show tutorial index', 'แสดงสารบัญบทเรียน')}</span>
              </button>
            )}
          </div>

          {nextUrl ? (
            <Link to={nextUrl} className="w3doc-nav-btn w3doc-nav-btn--next">
              <span>{t('Next', 'ถัดไป')}: {nextSubPage.title}</span>
              <ChevronRightIcon size={15} />
            </Link>
          ) : (
            <Link to={`/subjects/${subjectId}`} className="w3doc-nav-btn w3doc-nav-btn--next">
              <span>{t('All Com-Prog topics', 'หัวข้อการเขียนโปรแกรมทั้งหมด')}</span>
              <ChevronRightIcon size={15} />
            </Link>
          )}
        </div>

        {/* Document Handbook Header Banner */}
        <header className="w3doc-hero">
          <div className="w3doc-hero__eyebrow-row">
            <span className="w3doc-hero__chapter-badge">
              {docEntry?.chapterBadge || `Chapter ${subCurrentIndex + 1}`}
            </span>
            <span className="w3doc-hero__part-badge">
              {docEntry?.partBadge || activeSubPage?.tag || 'Reference handbook'}
            </span>
          </div>

          <h1 className="w3doc-hero__title">
            {activeSubPage?.title || rawTopicData.title}
          </h1>

          {activeSubPage?.subtitle && (
            <p className="w3doc-hero__subtitle">{activeSubPage.subtitle}</p>
          )}

          {/* Thai Chapter Explanation Banner when Thai language is selected */}
          {isThai && activeSubPage?.overview && (
            <div className="w3doc-callout w3doc-callout--tip w3doc-callout--thai-overview">
              <div className="w3doc-callout__title">
                <InfoIcon size={15} />
                <strong>คำอธิบายสรุปเนื้อหาประจำบท (Thai Chapter Overview)</strong>
              </div>
              {(Array.isArray(activeSubPage.overview) ? activeSubPage.overview : [activeSubPage.overview]).map(
                (para, idx) => (
                  <p key={idx} className="w3doc-callout__body">
                    {renderInlineCode(para)}
                  </p>
                )
              )}
            </div>
          )}

          {/* Contextual Master Handbook Download Banner */}
          <TopicDownloadBtn topicId={topicId} />

          {/* Quick Jump to Sections on This Page */}
          {docEntry?.sections?.length > 0 && (
            <div className="w3doc-jump-bar">
              <span className="w3doc-jump-bar__label">{t('On this page', 'ในหน้านี้')}</span>
              {docEntry.sections.map((sec) => (
                <button
                  key={sec.num}
                  type="button"
                  onClick={() => scrollToSection(`doc-sec-${sec.num}`)}
                  className="w3doc-jump-chip"
                >
                  <span>{sec.num} {sec.title.split('&')[0].trim()}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection('interactive-lab')}
                className="w3doc-jump-chip w3doc-jump-chip--ide"
              >
                <TerminalIcon size={13} />
                <span>{t('Interactive IDE & visualizer', 'IDE และจำลองหน่วยความจำโต้ตอบ')}</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('equations-section')}
                className="w3doc-jump-chip"
              >
                <SearchIcon size={13} />
                <span>{t('Syntax reference', 'อ้างอิงไวยากรณ์ (Syntax)')}</span>
              </button>
            </div>
          )}
        </header>

        {/* Numbered Handbook Documentation Sections */}
        <div className="w3doc-sections-flow">
          {docEntry?.sections?.map((sec) => (
            <section
              key={sec.num}
              id={`doc-sec-${sec.num}`}
              className="w3doc-section"
            >
              <h2 className="w3doc-section__heading">
                <span className="w3doc-section__num">{sec.num}</span>
                <span>{sec.title}</span>
              </h2>

              {sec.paragraphs?.map((p, pIdx) => (
                <p key={pIdx} className="w3doc-paragraph">
                  {renderInlineCode(p)}
                </p>
              ))}

              {sec.bullets?.length > 0 && (
                <ul className="w3doc-bullet-list">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="w3doc-bullet-item">
                      {renderInlineCode(b)}
                    </li>
                  ))}
                </ul>
              )}

              {/* Visual Lecture Slide Diagram */}
              {sec.diagram && <LectureDiagram diagram={sec.diagram} />}

              {/* Structured Handbook Reference Table */}
              {sec.table && (
                <div className="w3doc-table-wrap">
                  <table className="w3doc-table">
                    <thead>
                      <tr>
                        {sec.table.headers.map((h, hIdx) => (
                          <th key={hIdx}>{renderInlineCode(h)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{renderInlineCode(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Example Box */}
              {sec.example && (
                <div className="w3doc-example-card">
                  <div className="w3doc-example-card__header">
                    <div className="w3doc-example-card__title">
                      <span className="w3doc-example-card__dot" aria-hidden="true" />
                      <span>{sec.example.title}</span>
                    </div>
                    <div className="w3doc-example-card__actions">
                      <button
                        type="button"
                        className="w3doc-copy-btn"
                        onClick={() => handleCopy(sec.example.code, sec.num)}
                      >
                        {copiedId === sec.num ? (
                          <>
                            <CheckIcon size={13} />
                            <span>{t('Copied', 'คัดลอกแล้ว')}</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon size={13} />
                            <span>{t('Copy', 'คัดลอก')}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        className="w3doc-try-btn"
                        onClick={() =>
                          onTryCodeInIDE?.(
                            sec.example.code,
                            sec.example.output,
                            sec.example.title
                          )
                        }
                      >
                        <PlayIcon size={13} />
                        <span>{t('Open in IDE', 'เปิดใน IDE')}</span>
                      </button>
                    </div>
                  </div>

                  <pre className="w3doc-example-card__code">
                    <code>{sec.example.code}</code>
                  </pre>

                  {sec.example.output && (
                    <div className="w3doc-output-box">
                      <div className="w3doc-output-box__label">
                        {t('Sample execution output', 'ผลลัพธ์การรันตัวอย่าง')}
                      </div>
                      <pre className="w3doc-output-box__pre">
                        <code>{sec.example.output}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* Handbook Callout Box */}
              {sec.callout && (
                <div className={`w3doc-callout w3doc-callout--${sec.callout.type}`}>
                  <div className="w3doc-callout__title">
                    <span aria-hidden="true">
                      {sec.callout.type === 'tip' ? (
                        <LightbulbIcon size={15} />
                      ) : sec.callout.type === 'critical' ? (
                        <ZapIcon size={15} />
                      ) : (
                        <AlertTriangleIcon size={15} />
                      )}
                    </span>
                    <strong>{sec.callout.title}</strong>
                  </div>
                  <p className="w3doc-callout__body">
                    {renderInlineCode(sec.callout.body)}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Markdown + YAML Mini-Database Notes when present */}
        {activeSubPage?.markdownBody && (
          <MarkdownReader
            content={activeSubPage.markdownBody}
            sourceFile={activeSubPage._dbMeta?.sourceFile}
            onTryCodeInIDE={(snippet) => onTryCodeInIDE?.(snippet, null, activeSubPage.title)}
          />
        )}

        {/* Embedded Interactive IDE & Data/Memory Visualizer Workbench */}
        <div className="w3doc-lab-dock">
          {renderInteractiveLab?.()}
        </div>

        {/* Code Syntax & Grammar Reference Cards */}
        {syntaxItems.length > 0 && (
          <section id="equations-section" className="w3doc-syntax-section">
            <div className="w3doc-syntax-section__header">
              <span className="w3doc-section__num">Syntax</span>
              <div>
                <h2 className="w3doc-syntax-section__title">
                  {t('Grammar Rules, Compiler Mechanics & Token Breakdown', 'กฎไวยากรณ์ กลไกของคอมไพเลอร์ และการแยกส่วนประกอบโค้ด')}
                </h2>
                <p className="w3doc-syntax-section__sub">
                  {t(
                    'Detailed breakdown of syntax templates, under-the-hood execution, and token constraints.',
                    'รายละเอียดโครงสร้างไวยากรณ์ การทำงานเบื้องหลังของระบบ และข้อกำหนดของแต่ละโทเคน'
                  )}
                </p>
              </div>
            </div>

            <div className="topic-syntax-list">
              {syntaxItems.map((item, idx) => (
                <CodeSyntaxInspector
                  key={idx}
                  syntaxItem={item}
                  index={idx}
                  onLoadToIDE={(snippet) =>
                    onTryCodeInIDE?.(snippet, item.expectedOutput, item.title)
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Prev / Next Chapter Navigation Bar */}
        <div className="w3doc-nav-bar w3doc-nav-bar--bottom">
          <Link to={prevUrl} className="w3doc-nav-btn w3doc-nav-btn--prev">
            <ChevronLeftIcon size={15} />
            <span>
              {prevSubPage
                ? `${t('Previous', 'บทก่อนหน้า')}: ${prevSubPage.title}`
                : t('Back to Com-Prog', 'กลับสู่การเขียนโปรแกรม')}
            </span>
          </Link>

          <span className="w3doc-nav-meta__pill">
            {rawTopicData.title} · {t(`Chapter ${subCurrentIndex + 1} of ${subPages.length}`, `บทที่ ${subCurrentIndex + 1} จาก ${subPages.length}`)}
          </span>

          {nextUrl ? (
            <Link to={nextUrl} className="w3doc-nav-btn w3doc-nav-btn--next">
              <span>{t('Next chapter', 'บทถัดไป')}: {nextSubPage.title}</span>
              <ChevronRightIcon size={15} />
            </Link>
          ) : (
            <Link to={`/subjects/${subjectId}`} className="w3doc-nav-btn w3doc-nav-btn--next">
              <span>{t('Return to Com-Prog', 'กลับสู่หน้าวิชา')}</span>
              <ChevronRightIcon size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
