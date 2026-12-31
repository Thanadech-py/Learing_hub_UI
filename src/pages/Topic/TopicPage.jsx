import { useState, useEffect, lazy, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getSubjectById } from '../../data/subjects/index.js';
import { getTopicData, getAllTopicsForSubject } from '../../data/topicRegistry.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import {
  localizeSubject,
  localizeTopicData,
  formatLevelBadge,
} from '../../i18n/thaiTranslations.js';
import { getSubjectVisualization } from '../../components/visualizations/index.js';
import { supports3D } from '../../data/viz3dSupport.js';

const Universal3DViz = lazy(() =>
  import('../../components/visualizations/shared/Universal3DViz.jsx')
);
import EquationInspector from '../../components/EquationInspector/EquationInspector.jsx';
import CodeSyntaxInspector from '../../components/CodeSyntaxInspector/CodeSyntaxInspector.jsx';
import ComProgDocView from '../../components/ComProgDocView/ComProgDocView.jsx';
import MarkdownReader from '../../components/MarkdownReader/MarkdownReader.jsx';
import GuidedLesson from '../../components/GuidedLesson/GuidedLesson.jsx';
import { getGuidedLesson } from '../../database/guided/index.js';
import IntegratedIDE from '../../components/visualizations/comProg/IntegratedIDE.jsx';
import { getCodeSyntaxForTopic } from '../../data/comProgTopics/codeSyntaxRegistry.js';
import TopicDownloadBtn from '../../components/TopicDownloadBtn/TopicDownloadBtn.jsx';
import PracticeScratchpad from '../../components/PracticeScratchpad/PracticeScratchpad.jsx';
import MathView from '../../components/MathView/MathView.jsx';
import NotFound from '../NotFound/NotFound.jsx';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  BoxIcon,
  ColumnsIcon,
  LayersIcon,
  LightbulbIcon,
  RowsIcon,
  TerminalIcon,
  ZapIcon,
} from '../../components/Icons/UiIcons.jsx';
import './TopicPage.css';

export default function TopicPage() {
  const { subjectId, topicId, subTopicId } = useParams();
  const { lang, t } = useLanguage();
  const { theme: readingTheme, setTheme: handleReadingThemeChange, getSubjectAccent } = useTheme();
  const rawSubject = getSubjectById(subjectId);
  const subject = localizeSubject(rawSubject, lang);
  const [layoutMode, setLayoutMode] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        return localStorage.getItem('preferred_topic_layout_v2') || 'stacked';
      } catch {
        return 'stacked';
      }
    }
    return 'stacked';
  });

  const handleLayoutChange = (mode) => {
    setLayoutMode(mode);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('preferred_topic_layout_v2', mode);
      } catch {}
    }
  };

  // 2D vs 3D visualization option for standard topics
  const [vizDimension, setVizDimension] = useState(
    subjectId === 'linear-algebra' ? '3d' : '2d'
  );
  // Dedicated mode for Com-Prog: 'ide' (interactive test editor) | '2d' (data/memory viz) | '3d' (system architecture)
  const [comProgVizMode, setComProgVizMode] = useState(topicId === 'ros' ? '2d' : 'ide');

  const handleDimensionSwitch = (mode) => {
    setVizDimension(mode);
    window.dispatchEvent(new CustomEvent('viz-dimension-change', { detail: mode }));
  };

  // Sync default dimension when switching topics/subjects
  useEffect(() => {
    const canUse3D = supports3D(subjectId, topicId, subTopicId || null, null);
    setVizDimension(canUse3D && subjectId === 'linear-algebra' ? '3d' : '2d');
    setComProgVizMode(topicId === 'ros' ? '2d' : 'ide');
  }, [subjectId, topicId, subTopicId]);

  // Load topic details from unified data registry and localize for active language
  const baseTopicData = getTopicData(subjectId, topicId);
  const rawTopicData = localizeTopicData(baseTopicData, subjectId, topicId, lang);
  const allSubjectTopics = getAllTopicsForSubject(subjectId).map((tp) =>
    localizeTopicData(tp, subjectId, tp.id, lang)
  );

  // Determine if topic has internal sub-pages (e.g. Integrals techniques, Waves)
  const hasSubPages = Boolean(rawTopicData?.subPages?.length);
  const isTopicHomePage = !subTopicId || subTopicId === rawTopicData?.subPages?.[0]?.id;
  const activeSubId = subTopicId || (hasSubPages ? rawTopicData.subPages[0].id : null);
  const activeSubPage = hasSubPages
    ? rawTopicData.subPages.find((sp) => sp.id === activeSubId) || rawTopicData.subPages[0]
    : null;

  // The active content to display (sub-page if active, otherwise topic)
  const currentContent = activeSubPage || rawTopicData;

  const isComProg = subjectId === 'com-prog';
  const isRosTopic = isComProg && topicId === 'ros';
  const showVizPane = !isRosTopic || isTopicHomePage;
  const has3DSupport = supports3D(subjectId, topicId, activeSubPage?.id, currentContent);
  const show3D = has3DSupport && vizDimension === '3d';
  const comProgSyntaxItems = isComProg && topicId !== 'ros'
    ? getCodeSyntaxForTopic(topicId, activeSubPage?.id, currentContent, lang)
    : [];

  // Other sub-topics to display as navigation cards
  const otherSubTopicCards = hasSubPages
    ? rawTopicData.subPages.filter((sp, idx) => idx > 0 && (isTopicHomePage || sp.id !== activeSubPage?.id))
    : [];

  // Find index for sub-page pagination inside the topic
  const subCurrentIndex = hasSubPages
    ? rawTopicData.subPages.findIndex((sp) => sp.id === (activeSubPage?.id || activeSubId))
    : -1;
  const prevSubPage = subCurrentIndex > 0 ? rawTopicData.subPages[subCurrentIndex - 1] : null;
  const nextSubPage =
    subCurrentIndex >= 0 && subCurrentIndex < rawTopicData.subPages.length - 1
      ? rawTopicData.subPages[subCurrentIndex + 1]
      : null;

  // Find index for overarching topic prev/next navigation
  const currentIndex = allSubjectTopics.findIndex((tp) => tp.id === topicId);
  const prevTopic = currentIndex > 0 ? allSubjectTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < allSubjectTopics.length - 1 ? allSubjectTopics[currentIndex + 1] : null;

  useEffect(() => {
    if (activeSubPage && !isTopicHomePage) {
      document.title = `${activeSubPage.title} · ${rawTopicData.title} · Learning Space`;
    } else if (rawTopicData) {
      document.title = `${rawTopicData.title} · Learning Space`;
    } else {
      document.title = 'Topic · Learning Space';
    }
  }, [rawTopicData, activeSubPage, isTopicHomePage]);

  if (!subject) {
    return <NotFound />;
  }

  if (!rawTopicData) {
    return (
      <div className="topic-not-found">
        <nav className="topic-breadcrumb">
          <Link to="/">{t('Home', 'หน้าหลัก')}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${subject.id}`}>{subject.title}</Link>
          <span aria-hidden="true">/</span>
          <span>{topicId}</span>
        </nav>
        <section className="not-found">
          <p className="eyebrow">{t('Coming Soon', 'กำลังพัฒนา')}</p>
          <h1 className="not-found__title">
            {t('Topic in development', 'บทเรียนนี้อยู่ระหว่างการพัฒนา')}
          </h1>
          <p className="not-found__text">
            {t(
              `The topic page for "${topicId}" is currently being prepared with interactive visualizations.`,
              `หน้าบทเรียนสำหรับ "${topicId}" กำลังอยู่ระหว่างการจัดทำเนื้อหาและภาพจำลองเชิงโต้ตอบ`
            )}
          </p>
          <Link to={`/subjects/${subject.id}`} className="not-found__link">
            <ArrowLeftIcon size={16} />
            <span>{t(`Back to ${subject.title}`, `กลับไปหน้า ${subject.title}`)}</span>
          </Link>
        </section>
      </div>
    );
  }

  const VizComponent = getSubjectVisualization(subjectId, topicId, activeSubPage?.id);
  const guidedLesson = getGuidedLesson(subjectId, topicId);

  if (isComProg && topicId !== 'ros') {
    return (
      <div className="topic-page" style={{ '--accent': getSubjectAccent(subject.id, subject.accent) }}>
        {/* Breadcrumb Navigation */}
        <nav className="topic-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">{t('Home', 'หน้าหลัก')}</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/subjects/${subject.id}`}>{subject.title}</Link>
          <span aria-hidden="true">/</span>
          {hasSubPages && !isTopicHomePage ? (
            <>
              <Link to={`/subjects/${subject.id}/${topicId}`}>{rawTopicData.title}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{activeSubPage.title}</span>
            </>
          ) : (
            <span aria-current="page">{rawTopicData.title}</span>
          )}
        </nav>

        <ComProgDocView
          subjectId={subjectId}
          topicId={topicId}
          rawTopicData={rawTopicData}
          activeSubPage={activeSubPage}
          isTopicHomePage={isTopicHomePage}
          subCurrentIndex={subCurrentIndex}
          prevSubPage={prevSubPage}
          nextSubPage={nextSubPage}
          syntaxItems={comProgSyntaxItems}
          onTryCodeInIDE={(snippet, expectedOutput, title) => {
            setComProgVizMode('ide');
            window.dispatchEvent(
              new CustomEvent('load-code-to-ide', {
                detail: { code: snippet, expectedOutput, title },
              })
            );
            setTimeout(() => {
              const labElem = document.getElementById('interactive-lab');
              if (labElem) labElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 60);
          }}
          renderInteractiveLab={() => (
            <section id="interactive-lab" className="topic-section topic-section--viz">
              <div className="topic-section__header topic-section__header--viz">
                <div className="topic-section__header-left">
                  <span className="topic-section__number">LAB</span>
                  <div>
                    <h2 className="topic-section__title">
                      {comProgVizMode === 'ide'
                        ? t(
                            'Try it Yourself — Integrated IDE & Code Execution Lab',
                            'ทดลองด้วยตัวเอง — ห้องปฏิบัติการรันโค้ดและ IDE แบบบูรณาการ'
                          )
                        : comProgVizMode === '3d'
                        ? t('3D System Architecture View', 'มุมมองสถาปัตยกรรมระบบ 3 มิติ')
                        : topicId === 'ros' ? t('ROS Pipeline & Architecture Diagrams', 'แผนภาพการไหลข้อมูลและสถาปัตยกรรม ROS') : t('Interactive Data & Memory Visualizer', 'จำลองโครงสร้างข้อมูลและหน่วยความจำเชิงโต้ตอบ')}
                    </h2>
                    <p className="topic-section__desc">
                      {comProgVizMode === 'ide'
                        ? t(
                            'Write, test, and run code or click "Open in IDE" in any example above.',
                            'เขียน ทดสอบ และรันโค้ดได้ทันที หรือคลิกปุ่ม "เปิดใน IDE" จากตัวอย่างด้านบน'
                          )
                        : comProgVizMode === '3d'
                        ? t(
                            'Orbit in 3D space (drag to rotate, scroll to zoom) and inspect hardware architecture.',
                            'หมุนดูในปริภูมิ 3 มิติ (ลากเมาส์เพื่อหมุน เลื่อนลูกกลิ้งเพื่อซูม) เพื่อสำรวจสถาปัตยกรรมฮาร์ดแวร์'
                          )
                        : t(
                            'Inspect contiguous byte addresses, pointer arrows, heap allocations, and object bindings in real time.',
                            'ตรวจสอบที่อยู่ไบต์ในหน่วยความจำ ลูกศรตัวชี้ การจองหน่วยความจำ Heap และการอ้างอิงออบเจกต์แบบเรียลไทม์'
                          )}
                    </p>
                  </div>
                </div>

                <div
                  className="viz-dimension-switch viz-dimension-switch--comprog"
                  role="group"
                  aria-label="Toggle IDE, Data Viz, or 3D"
                >
                  <button
                    type="button"
                    className={`viz-dimension-btn ${comProgVizMode === 'ide' ? 'viz-dimension-btn--active' : ''}`}
                    onClick={() => setComProgVizMode('ide')}
                  >
                    <TerminalIcon size={14} />
                    <span>{t('Interactive IDE', 'IDE ทดสอบโค้ด')}</span>
                  </button>
                  <button
                    type="button"
                    className={`viz-dimension-btn ${comProgVizMode === '2d' ? 'viz-dimension-btn--active' : ''}`}
                    onClick={() => setComProgVizMode('2d')}
                  >
                    <LayersIcon size={14} />
                    <span>{t('Data & Memory', 'ข้อมูลและหน่วยความจำ')}</span>
                  </button>
                </div>
              </div>

              {comProgVizMode === 'ide' ? (
                <IntegratedIDE topicId={topicId} subTopicId={activeSubPage?.id} />
              ) : VizComponent ? (
                <VizComponent />
              ) : (
                <div className="topic-viz-placeholder">
                  {t('Visualization for this topic is loading...', 'กำลังโหลดภาพจำลองสำหรับบทเรียนนี้...')}
                </div>
              )}
            </section>
          )}
        />

        {guidedLesson && (
          <section id="guided-lesson-section" className="topic-section topic-section--comprog-guided" style={{ marginTop: '32px' }}>
            <div className="topic-section__header">
              <span className="topic-section__number">GUIDE</span>
              <div>
                <h2 className="topic-section__title">
                  {t('Step-by-Step Guided Lesson', 'บทเรียนปูพื้นทีละขั้น (เริ่มจากศูนย์)')}
                </h2>
                <p className="topic-section__desc">
                  {t(
                    'Guiding question, prerequisites, worked examples, pitfalls, and check-yourself practice with separate hints and solutions.',
                    'คำถามนำ ทบทวนพื้นฐาน ตัวอย่างทีละขั้น จุดพลาด และแบบฝึกหัดแยกคำใบ้กับเฉลย'
                  )}
                </p>
              </div>
            </div>
            <GuidedLesson lesson={guidedLesson} />
          </section>
        )}

        {/* Bottom Topic Pagination (Prev / Next Subject Topic) */}
        <footer className="topic-pagination">
          {prevTopic && !prevTopic.inDevelopment ? (
            <Link
              to={`/subjects/${subject.id}/${prevTopic.id}`}
              className="topic-pagination-link topic-pagination-link--prev"
            >
              <span className="topic-pagination-dir">
                <ArrowLeftIcon size={14} />
                <span>{t('Previous Track', 'หลักสูตรก่อนหน้า')}</span>
              </span>
              <span className="topic-pagination-title">{prevTopic.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextTopic && !nextTopic.inDevelopment && (
            <Link
              to={`/subjects/${subject.id}/${nextTopic.id}`}
              className="topic-pagination-link topic-pagination-link--next"
            >
              <span className="topic-pagination-dir">
                <span>{t('Next Track', 'หลักสูตรถัดไป')}</span>
                <ArrowRightIcon size={14} />
              </span>
              <span className="topic-pagination-title">{nextTopic.title}</span>
            </Link>
          )}
        </footer>
      </div>
    );
  }

  return (
    <div className="topic-page" style={{ '--accent': getSubjectAccent(subject.id, subject.accent) }}>
      {/* Breadcrumb Navigation */}
      <nav className="topic-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">{t('Home', 'หน้าหลัก')}</Link>
        <span aria-hidden="true">/</span>
        <Link to={`/subjects/${subject.id}`}>{subject.title}</Link>
        <span aria-hidden="true">/</span>
        {hasSubPages && !isTopicHomePage ? (
          <>
            <Link to={`/subjects/${subject.id}/${topicId}`}>{rawTopicData.title}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{activeSubPage.title}</span>
          </>
        ) : (
          <span aria-current="page">{rawTopicData.title}</span>
        )}
      </nav>

      {/* Sub-Topic Back-to-Home Banner when viewing a specific sub-topic page */}
      {hasSubPages && !isTopicHomePage && (
        <div className="subtopic-return-bar">
          <Link to={`/subjects/${subject.id}/${topicId}`} className="subtopic-return-btn">
            <ArrowLeftIcon size={14} />
            <span>{t(`Back to ${rawTopicData.title}`, `กลับสู่หน้าหลัก ${rawTopicData.title}`)}</span>
          </Link>
          <span className="subtopic-return-meta">
            {t(
              `Chapter ${subCurrentIndex + 1} of ${rawTopicData.subPages.length}`,
              `บทที่ ${subCurrentIndex + 1} จาก ${rawTopicData.subPages.length}`
            )}{' '}
            · {activeSubPage.tag || activeSubPage.title}
          </span>
        </div>
      )}

      {/* Hero Header */}
      <header className="topic-hero">
        <div className="topic-hero__meta">
          <span className="eyebrow">{subject.title}</span>
          {rawTopicData.level && (
            <span className={`topic-level-badge topic-level-badge--${rawTopicData.level.toLowerCase()}`}>
              {formatLevelBadge(rawTopicData.level, lang)}
            </span>
          )}
          {currentContent.estimatedTime && (
            <span className="topic-time-badge">{currentContent.estimatedTime}</span>
          )}
        </div>

        <h1 className="topic-hero__title">
          {hasSubPages && !isTopicHomePage ? activeSubPage.title : rawTopicData.title}
        </h1>
        {currentContent.subtitle && <p className="topic-hero__subtitle">{currentContent.subtitle}</p>}

        {currentContent.overview && (
          <div className="topic-hero__overview">
            {currentContent.overview.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* Contextual Master Handbook Download Banner */}
        <TopicDownloadBtn topicId={topicId} />
      </header>

      {/* Sub-Pages Ribbon Bar when a topic has connected sub-topics */}
      {hasSubPages && (
        <nav className="topic-subpages-bar" aria-label="Sub-topic chapters">
          <div className="topic-subpages-header">
            <span className="topic-subpages-header__title">
              <BookOpenIcon size={15} />
              <span>
                {t(
                  `Chapters & techniques in ${rawTopicData.title}`,
                  `บทเรียนย่อยและเทคนิคใน ${rawTopicData.title}`
                )}
              </span>
            </span>
            <span className="topic-subpages-header__counter">
              {t(
                `${rawTopicData.subPages.length} sub-topics`,
                `ทั้งหมด ${rawTopicData.subPages.length} หัวข้อย่อย`
              )}
            </span>
          </div>
          <div className="topic-subpages-tabs">
            {rawTopicData.subPages.map((sp, idx) => {
              const isActive = (isTopicHomePage && idx === 0) || activeSubPage?.id === sp.id;
              const linkTarget =
                idx === 0
                  ? `/subjects/${subject.id}/${topicId}`
                  : `/subjects/${subject.id}/${topicId}/${sp.id}`;
              return (
                <Link
                  key={sp.id}
                  to={linkTarget}
                  className={`topic-subpage-tab ${isActive ? 'topic-subpage-tab--active' : ''}`}
                >
                  <span className="topic-subpage-tab__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{sp.title}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Quick Nav Anchors + 2D/3D Switcher + Layout & Reading Theme Controls */}
      <div className="topic-anchors-bar">
        <nav className="topic-anchors" aria-label={t('Jump to section', 'ข้ามไปยังส่วน')}
          onClick={(event) => {
            // In HashRouter a plain fragment would replace the lesson URL.
            const link = event.target.closest('a[href^="#"]');
            if (!link) return;
            event.preventDefault();
            document.getElementById(link.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}>
          {showVizPane && (
            <a href="#interactive-lab" className="topic-anchor-btn topic-anchor-btn--highlight">
              {t('Lab', 'ทดลองโต้ตอบ')}
            </a>
          )}
          {(guidedLesson || currentContent.markdownBody) && (
            <a href="#markdown-knowledge-section" className="topic-anchor-btn">
              {t('Lesson', 'เนื้อหา')}
            </a>
          )}
          {(isComProg ? comProgSyntaxItems.length > 0 : currentContent.equations?.length > 0) && (
            <a href="#equations-section" className="topic-anchor-btn">
              {isComProg ? t('Syntax', 'ไวยากรณ์') : t('Equations', 'สมการ')}
            </a>
          )}
          {currentContent.keyConcepts?.length > 0 && (
            <a href="#concepts-section" className="topic-anchor-btn">
              {t('Examples', 'ตัวอย่าง')}
            </a>
          )}
        </nav>

        <div className="topic-toolbar-controls">
          {/* Visualization Option Toggle */}
          {isComProg && !isRosTopic ? (
            <div className="topic-layout-toggle" role="group" aria-label="Com-Prog workspace view mode">
              <span className="topic-layout-toggle__label">{t('Mode', 'โหมด')}</span>
              {topicId !== 'ros' && (
                <button
                  type="button"
                  className={`topic-layout-btn ${comProgVizMode === 'ide' ? 'topic-layout-btn--active' : ''}`}
                  onClick={() => setComProgVizMode('ide')}
                  title="Switch to Interactive Testing IDE"
                >
                  <TerminalIcon size={14} />
                  <span>IDE Lab</span>
                </button>
              )}
              <button
                type="button"
                className={`topic-layout-btn ${comProgVizMode === '2d' ? 'topic-layout-btn--active' : ''}`}
                onClick={() => setComProgVizMode('2d')}
                title="Switch to Data & Memory Visualizer"
              >
                <LayersIcon size={14} />
                <span>Data Viz</span>
              </button>
            </div>
          ) : has3DSupport ? (
            <div className="topic-layout-toggle" role="group" aria-label="Visualization dimension mode">
              <span className="topic-layout-toggle__label">{t('Visualizer', 'แสดงผล')}</span>
              <button
                type="button"
                className={`topic-layout-btn ${vizDimension === '2d' ? 'topic-layout-btn--active' : ''}`}
                onClick={() => handleDimensionSwitch('2d')}
                title="Switch to 2D Interactive View"
              >
                <LayersIcon size={14} />
                <span>{t('2D View', 'มุมมอง 2D')}</span>
              </button>
              <button
                type="button"
                className={`topic-layout-btn ${vizDimension === '3d' ? 'topic-layout-btn--active' : ''}`}
                onClick={() => handleDimensionSwitch('3d')}
                title="Switch to 3D Isometric View (Drag to Orbit)"
              >
                <BoxIcon size={14} />
                <span>{t('3D View', 'มุมมอง 3D')}</span>
              </button>
            </div>
          ) : null}

          {/* Workbench Layout Switcher (Reading-First vs Split) */}
          {showVizPane && (
          <div className="topic-layout-toggle topic-layout-toggle--workspace" role="group" aria-label="Workbench layout mode">
            <span className="topic-layout-toggle__label">{t('Layout', 'มุมมอง')}</span>
            <button
              type="button"
              className={`topic-layout-btn ${layoutMode === 'stacked' ? 'topic-layout-btn--active' : ''}`}
              onClick={() => handleLayoutChange('stacked')}
              title={t('Reading-first layout with full-width lab above', 'โหมดอ่านสบายตา: Lab เต็มกว้างด้านบน + บทความกลางจอ')}
            >
              <RowsIcon size={14} />
              <span>{t('Read', 'หน้าอ่าน')}</span>
            </button>
            <button
              type="button"
              className={`topic-layout-btn ${layoutMode === 'split' ? 'topic-layout-btn--active' : ''}`}
              onClick={() => handleLayoutChange('split')}
              title={t('Side-by-side split view', 'มุมมองแบ่งสองฝั่ง (Split)')}
            >
              <ColumnsIcon size={14} />
              <span>{t('Split', 'แบ่งข้าง')}</span>
            </button>
          </div>
          )}

          {/* Site-Wide Theme Switcher (Dark vs Light) */}
          <div className="topic-layout-toggle" role="group" aria-label={t('Theme', 'ธีม')}>
            <span className="topic-layout-toggle__label">{t('Theme', 'ธีม')}</span>
            <button
              type="button"
              className={`topic-layout-btn ${readingTheme === 'dark' ? 'topic-layout-btn--active' : ''}`}
              onClick={() => handleReadingThemeChange('dark')}
              title={t('High-contrast dark reading mode', 'โหมดอ่านพื้นมืด (คมชัด)')}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span>{t('Dark', 'มืด')}</span>
            </button>
            <button
              type="button"
              className={`topic-layout-btn ${readingTheme === 'light' ? 'topic-layout-btn--active' : ''}`}
              onClick={() => handleReadingThemeChange('light')}
              title={t('Paper light reading mode (Medium style)', 'โหมดอ่านพื้นสว่างแบบกระดาษ (Medium)')}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
              <span>{t('Light', 'สว่าง')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workbench Layout: Wide Visualizer stays with explanations */}
      <div className={`topic-workbench ${showVizPane && layoutMode === 'split' ? 'topic-workbench--split' : 'topic-workbench--stacked'}`}>
        {/* Sticky Wide Visualizer Pane */}
        {showVizPane && (
        <aside className="topic-workbench__viz-pane">
          <section id="interactive-lab" className="topic-section topic-section--viz">
            {isComProg ? (
              <>
                <div className="topic-section__header topic-section__header--viz">
                  <div className="topic-section__header-left">
                    <span className="topic-section__number">01</span>
                    <div>
                      <h2 className="topic-section__title">
                        {comProgVizMode === 'ide'
                          ? t('Integrated IDE & Code Execution Lab', 'ห้องปฏิบัติการรันโค้ดและ IDE แบบบูรณาการ')
                          : comProgVizMode === '3d'
                          ? t('3D System Architecture View', 'มุมมองสถาปัตยกรรมระบบ 3 มิติ')
                          : topicId === 'ros' ? t('ROS Pipeline & Architecture Diagrams', 'แผนภาพการไหลข้อมูลและสถาปัตยกรรม ROS') : t('Interactive Data & Memory Visualizer', 'จำลองโครงสร้างข้อมูลและหน่วยความจำเชิงโต้ตอบ')}
                      </h2>
                      <p className="topic-section__desc">
                        {comProgVizMode === 'ide'
                          ? t(
                              'Write, test, and execute code in real-time with simulated compiler output, runtime telemetry, and live memory tracing.',
                              'เขียน ทดสอบ และรันโค้ดแบบเรียลไทม์ พร้อมผลลัพธ์จำลองจากคอมไพเลอร์และการติดตามหน่วยความจำสด'
                            )
                          : comProgVizMode === '3d'
                          ? t(
                              'Orbit in 3D space (drag to rotate, scroll to zoom) and inspect hardware architecture.',
                              'หมุนดูในปริภูมิ 3 มิติ (ลากเมาส์เพื่อหมุน เลื่อนลูกกลิ้งเพื่อซูม) เพื่อสำรวจสถาปัตยกรรมฮาร์ดแวร์'
                            )
                          : isRosTopic
                          ? t(
                              'Click each node or topic in the diagram to inspect its role, or switch tabs to compare ROS 1 (roscore) vs ROS 2 (DDS).',
                              'คลิกที่แต่ละส่วนในแผนภาพเพื่อดูหน้าที่ หรือสลับแท็บเทียบสถาปัตยกรรม ROS 1 (roscore) กับ ROS 2 (DDS)'
                            )
                          : t(
                              'Inspect contiguous byte addresses, pointer arrows, heap allocations, and register bits in real time.',
                              'ตรวจสอบที่อยู่ไบต์ในหน่วยความจำ ลูกศรตัวชี้ การจองหน่วยความจำ Heap และบิตในรีจิสเตอร์แบบเรียลไทม์'
                            )}
                      </p>
                    </div>
                  </div>

                  {!isRosTopic && (
                  <div className="viz-dimension-switch viz-dimension-switch--comprog" role="group" aria-label="Toggle IDE, Data Viz, or 3D">
                    {topicId !== 'ros' && (
                      <button
                        type="button"
                        className={`viz-dimension-btn ${comProgVizMode === 'ide' ? 'viz-dimension-btn--active' : ''}`}
                        onClick={() => setComProgVizMode('ide')}
                        title="Interactive IDE for testing code"
                      >
                        <TerminalIcon size={14} />
                        <span>{t('Interactive IDE', 'IDE ทดสอบโค้ด')}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      className={`viz-dimension-btn ${comProgVizMode === '2d' ? 'viz-dimension-btn--active' : ''}`}
                      onClick={() => setComProgVizMode('2d')}
                      title="Data & Memory Structure Visualizer"
                    >
                      <LayersIcon size={14} />
                      <span>{t('Data & Memory', 'ข้อมูลและหน่วยความจำ')}</span>
                    </button>
                  </div>
                  )}
                </div>

                {comProgVizMode === 'ide' && topicId !== 'ros' ? (
                  <IntegratedIDE topicId={topicId} subTopicId={activeSubPage?.id} />
                ) : VizComponent ? (
                  <VizComponent />
                ) : (
                  <div className="topic-viz-placeholder">
                    {t('Visualization for this topic is loading...', 'กำลังโหลดภาพจำลองสำหรับบทเรียนนี้...')}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="topic-section__header topic-section__header--viz">
                  <div className="topic-section__header-left">
                    <span className="topic-section__number">01</span>
                    <div>
                      <h2 className="topic-section__title">
                        {show3D
                          ? t('Interactive 3D Isometric Lab', 'ห้องปฏิบัติการจำลองภาพ 3 มิติ (3D Lab)')
                          : t('Interactive 2D Visualizer Lab', 'ห้องปฏิบัติการจำลองภาพ 2 มิติ (2D Lab)')}
                      </h2>
                      <p className="topic-section__desc">
                        {show3D
                          ? t(
                              'Orbit in 3D space (drag to rotate, scroll to zoom) and manipulate live parameters.',
                              'หมุนสำรวจในปริภูมิ 3 มิติ (คลิกค้างแล้วลากเพื่อหมุน เลื่อนลูกกลิ้งเพื่อซูม) และปรับค่าพารามิเตอร์แบบสด'
                            )
                          : t(
                              'Manipulate mathematical & physical parameters in real time alongside the derivations.',
                              'ปรับเปลี่ยนพารามิเตอร์ทางคณิตศาสตร์และฟิสิกส์แบบเรียลไทม์ควบคู่ไปกับสมการและคำอธิบาย'
                            )}
                      </p>
                    </div>
                  </div>

                  {has3DSupport && (
                    <div className="viz-dimension-switch" role="group" aria-label="Toggle 2D or 3D Visualization">
                      <button
                        type="button"
                        className={`viz-dimension-btn ${vizDimension === '2d' ? 'viz-dimension-btn--active' : ''}`}
                        onClick={() => handleDimensionSwitch('2d')}
                      >
                        <LayersIcon size={14} />
                        <span>{t('2D Classic', '2D มาตรฐาน')}</span>
                      </button>
                      <button
                        type="button"
                        className={`viz-dimension-btn ${vizDimension === '3d' ? 'viz-dimension-btn--active' : ''}`}
                        onClick={() => handleDimensionSwitch('3d')}
                      >
                        <BoxIcon size={14} />
                        <span>{t('3D Isometric', '3D สามมิติ')}</span>
                      </button>
                    </div>
                  )}
                </div>

                {show3D && subjectId !== 'linear-algebra' ? (
                  <Suspense fallback={<div className="topic-viz-placeholder">{t('Loading 3D view...', 'กำลังโหลดมุมมอง 3 มิติ...')}</div>}>
                    <Universal3DViz
                      subjectId={subjectId}
                      topicId={topicId}
                      subTopicId={activeSubPage?.id}
                    />
                  </Suspense>
                ) : VizComponent ? (
                  <VizComponent />
                ) : (
                  <div className="topic-viz-placeholder">
                    {t('Visualization for this topic is loading...', 'กำลังโหลดภาพจำลองสำหรับบทเรียนนี้...')}
                  </div>
                )}
              </>
            )}
          </section>
        </aside>
        )}

        {/* Content & Explanations Pane (Editorial Reading Surface) */}
        <main
          className={`topic-workbench__content-pane topic-reading-surface ${
            readingTheme === 'light' ? 'topic-reading-surface--light' : 'topic-reading-surface--dark'
          }`}
        >
          {/* Lesson Article (Markdown Knowledge Base) placed first for natural reading flow */}
          {(guidedLesson || currentContent.markdownBody) && (
            <section id="markdown-knowledge-section" className="topic-section topic-section--article">
              <div className="topic-section__header">
                <span className="topic-section__number">{showVizPane ? '02' : '01'}</span>
                <div>
                  <h2 className="topic-section__title">
                    {t('Lesson Explanation & Derivations', 'คำอธิบายบทเรียนและที่มาของเนื้อหา')}
                  </h2>
                  <p className="topic-section__desc">
                    {t(
                      'Start from zero: guiding question, prerequisites, plain intuition, worked examples, pitfalls, and check-yourself practice.',
                      'เริ่มจากศูนย์: คำถามนำ ทบทวนพื้นฐาน ภาพรวม ตัวอย่างทีละขั้น จุดพลาด และแบบฝึกหัดพร้อมคำใบ้กับเฉลยแยกกัน'
                    )}
                  </p>
                </div>
              </div>

              {guidedLesson && <GuidedLesson lesson={guidedLesson} />}

              {guidedLesson && currentContent.markdownBody ? (
                <details className="gl-details gl-audit" style={{ marginTop: '20px' }}>
                  <summary>{t('Additional reference notes (previous edition)', 'บันทึกอ้างอิงเพิ่มเติม (ฉบับเดิม)')}</summary>
                  <div style={{ paddingTop: '12px' }}>
                    <MarkdownReader
                      content={currentContent.markdownBody}
                      sourceFile={currentContent._dbMeta?.sourceFile}
                    />
                  </div>
                </details>
              ) : (
                <MarkdownReader
                  content={currentContent.markdownBody}
                  sourceFile={currentContent._dbMeta?.sourceFile}
                />
              )}
            </section>
          )}

          {/* Code Syntax Breakdown (Com-Prog) OR Equations & Variable Analysis */}
          {isComProg ? (
            comProgSyntaxItems.length > 0 && (
            <section id="equations-section" className="topic-section topic-section--syntax">
              <div className="topic-section__header">
                <span className="topic-section__number">{currentContent.markdownBody ? '03' : '02'}</span>
                <div>
                  <h2 className="topic-section__title">Code Syntax & Language Mechanics</h2>
                  <p className="topic-section__desc">
                    Syntax patterns, compiler & runtime execution model, grammar templates, token breakdowns, and how to program strictly adhering to language specifications.
                  </p>
                </div>
              </div>

              <div className="topic-syntax-list">
                {comProgSyntaxItems.map((item, idx) => (
                  <CodeSyntaxInspector
                    key={idx}
                    syntaxItem={item}
                    index={idx}
                    onLoadToIDE={(snippet) => {
                      setComProgVizMode('ide');
                      window.dispatchEvent(
                        new CustomEvent('load-code-to-ide', { detail: { code: snippet } })
                      );
                      const labElem = document.getElementById('interactive-lab');
                      if (labElem) labElem.scrollIntoView({ behavior: 'smooth' });
                    }}
                  />
                ))}
              </div>
            </section>
            )
          ) : currentContent.equations?.length > 0 ? (
            <section id="equations-section" className="topic-section">
              <div className="topic-section__header">
                <span className="topic-section__number">{currentContent.markdownBody ? '03' : '02'}</span>
                <div>
                  <h2 className="topic-section__title">
                    {t(
                      'Governing Equations & Variable Analysis',
                      'สมการหลักและการวิเคราะห์ความหมายตัวแปร (Equations & Variables)'
                    )}
                  </h2>
                  <p className="topic-section__desc">
                    {t(
                      'Every variable broken down in detail: physical meaning, SI units, and how it directly or inversely connects to the other variables.',
                      'แยกย่อยความหมายของทุกตัวแปรในสมการ หน่วยวัดมาตรฐาน SI และความสัมพันธ์แปรผันตรงหรือแปรผกผันกับตัวแปรอื่น'
                    )}
                  </p>
                </div>
              </div>

              <div className="topic-equations-list">
                {currentContent.equations?.map((eq, idx) => (
                  <EquationInspector key={`${subjectId}-${topicId}-${currentContent.id || idx}-${idx}`} equation={eq} index={idx} />
                ))}
              </div>
            </section>
          ) : null}

          {/* Section: Core Concepts & Worked Examples */}
          {currentContent.keyConcepts?.length > 0 && (
            <section id="concepts-section" className="topic-section">
              <div className="topic-section__header">
                <span className="topic-section__number">{currentContent.markdownBody ? '04' : '03'}</span>
                <div>
                  <h2 className="topic-section__title">
                    {t(
                      'Core Concepts & Worked Examples',
                      'แนวคิดหลักและตัวอย่างการคำนวณ (Core Concepts & Worked Examples)'
                    )}
                  </h2>
                  <p className="topic-section__desc">
                    {t(
                      'Foundational principles, step-by-step calculations, and key geometric insights.',
                      'หลักการพื้นฐาน ตัวอย่างการคำนวณทีละขั้นตอน และความหมายเชิงเรขาคณิต'
                    )}
                  </p>
                </div>
              </div>

              <div className="topic-concepts-grid">
                {currentContent.keyConcepts.map((concept, i) => {
                  const isShortcut =
                    concept.title?.startsWith('⚡') ||
                    concept.exampleLabel?.toLowerCase().includes('shortcut');
                  const cleanTitle = (concept.title || '').replace(/^⚡\s*/, '');
                  return (
                    <article
                      key={i}
                      className={`concept-card ${concept.latex ? 'concept-card--with-calc' : ''}`}
                    >
                      <div className="concept-card__header-row">
                        <span className="concept-card__icon" aria-hidden="true">
                          {isShortcut ? <ZapIcon size={16} /> : <LightbulbIcon size={16} />}
                        </span>
                        <h3 className="concept-card__title">{cleanTitle}</h3>
                      </div>
                      <p className="concept-card__content">{concept.content}</p>
                      {concept.scratchpad && (
                        <PracticeScratchpad
                          storageKey={`ls-scratch-${subjectId}-${topicId}-${i}`}
                        />
                      )}
                      {concept.solution && (
                        <details key={`${topicId}-${currentContent.id || i}-${i}`} className="concept-solution">
                          <summary>{t('Worked solution', 'เปิดดูวิธีทำและคำตอบ')}</summary>
                          <p className="concept-card__content">{concept.solution}</p>
                        </details>
                      )}
                      {concept.latex && (
                        <div className="concept-card__calc-box">
                          <span className="concept-card__calc-label">
                            {concept.exampleLabel ||
                              t(
                                'Worked calculation (matrix / vector form)',
                                'ตัวอย่างการคำนวณ (รูปเมทริกซ์ / เวกเตอร์)'
                              )}
                          </span>
                          <MathView
                            math={concept.latex}
                            block
                            fit
                            expandable
                            title={cleanTitle}
                            description={concept.exampleLabel}
                            className="concept-card__formula"
                          />
                          {concept.exampleNote && (
                            <p className="concept-card__calc-note">{concept.exampleNote}</p>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* Internal Sub-Topic Pagination (Prev / Next Technique inside chapter) */}
          {hasSubPages && !isTopicHomePage && (prevSubPage || nextSubPage) && (
            <nav className="subtopic-pagination" aria-label="Technique navigation">
              {prevSubPage ? (
                <Link
                  to={
                    prevSubPage.id === rawTopicData.subPages[0].id
                      ? `/subjects/${subject.id}/${topicId}`
                      : `/subjects/${subject.id}/${topicId}/${prevSubPage.id}`
                  }
                  className="subtopic-pagination__link"
                >
                  <ArrowLeftIcon size={14} />
                  <span>{t('Previous', 'ก่อนหน้า')}: {prevSubPage.title}</span>
                </Link>
              ) : (
                <div />
              )}

              {nextSubPage && (
                <Link
                  to={`/subjects/${subject.id}/${topicId}/${nextSubPage.id}`}
                  className="subtopic-pagination__link"
                >
                  <span>{t('Next', 'ถัดไป')}: {nextSubPage.title}</span>
                  <ArrowRightIcon size={14} />
                </Link>
              )}
            </nav>
          )}
        </main>
      </div>

      {/* Section 4: Sub-Topic Cards Directory (on Integral Home Page & Sub-Topic Pages) */}
      {hasSubPages && (
        <section id="subtopics-cards-section" className="topic-subtopics-directory">
          <div className="topic-section__header">
            <span className="topic-section__number">{isRosTopic ? '→' : '04'}</span>
            <div>
              <h2 className="topic-section__title">
                {isTopicHomePage
                  ? t(
                      `${rawTopicData.title} — Sub-Topics & Techniques`,
                      `${rawTopicData.title} — บทเรียนย่อยทั้งหมด`
                    )
                  : t(
                      `Explore More Chapters in ${rawTopicData.title}`,
                      `เลือกอ่านบทเรียนอื่นใน ${rawTopicData.title}`
                    )}
              </h2>
              <p className="topic-section__desc">
                {isRosTopic
                  ? t(
                      'Select any chapter below to read the complete self-contained lesson right inside Learning-Hub.',
                      'คลิกเลือกบทเรียนด้านล่างเพื่ออ่านเนื้อหาฉบับสมบูรณ์จบในเว็บได้เลย ไม่ต้องลิงก์ออกเว็บภายนอก'
                    )
                  : t(
                      'Select any sub-topic card below to open its dedicated explanation, governing equations, and interactive 2D/3D visualization page.',
                      'คลิกเลือกการ์ดหัวข้อย่อยด้านล่างเพื่อเปิดดูคำอธิบาย สมการหลัก และห้องทดลองจำลองภาพ 2D/3D ของหัวข้อนั้น'
                    )}
              </p>
            </div>
          </div>

          <div className="subtopics-cards-grid">
            {!isTopicHomePage && (
              <Link
                to={`/subjects/${subject.id}/${topicId}`}
                className="subtopic-nav-card subtopic-nav-card--home"
              >
                <div className="subtopic-nav-card__top">
                  <span className="subtopic-nav-card__badge">
                    {t('Chapter 1 · Home', 'บทที่ 1 · หน้าหลัก')}
                  </span>
                  <span className="subtopic-nav-card__tag">Foundations</span>
                </div>
                <h3 className="subtopic-nav-card__title">
                  {rawTopicData.subPages[0].title}
                </h3>
                <p className="subtopic-nav-card__desc">{rawTopicData.subPages[0].subtitle}</p>
                <div className="subtopic-nav-card__footer">
                  <span>
                    {isRosTopic
                      ? t('SVG Diagrams', 'แผนภาพ SVG โต้ตอบ')
                      : `${rawTopicData.subPages[0].equations?.length || 0} ${t('Core Formulas', 'สมการหลัก')}`}
                  </span>
                  <span className="subtopic-nav-card__cta">
                    <ArrowLeftIcon size={14} />
                    <span>{t('Back to Main Topic', 'กลับสู่หน้าหลัก')}</span>
                  </span>
                </div>
              </Link>
            )}

            {otherSubTopicCards.map((sp) => {
              const chapNum = rawTopicData.subPages.findIndex((item) => item.id === sp.id) + 1;
              const previewEq = sp.equations?.[0]?.latex;
              return (
                <Link
                  key={sp.id}
                  to={`/subjects/${subject.id}/${topicId}/${sp.id}`}
                  className="subtopic-nav-card"
                >
                  <div className="subtopic-nav-card__top">
                    <span className="subtopic-nav-card__badge">
                      {t(`Chapter ${chapNum}`, `บทที่ ${chapNum}`)}
                    </span>
                    {sp.tag && <span className="subtopic-nav-card__tag">{sp.tag}</span>}
                  </div>
                  <h3 className="subtopic-nav-card__title">
                    {sp.title}
                  </h3>
                  <p className="subtopic-nav-card__desc">{sp.subtitle}</p>
                  {previewEq && (
                    <div className="subtopic-nav-card__formula-preview">
                      <MathView math={previewEq} />
                    </div>
                  )}
                  <div className="subtopic-nav-card__footer">
                    <span>
                      {isRosTopic
                        ? t('Self-contained chapter', 'บทเรียนจบในเว็บ')
                        : `${sp.equations?.length || 0} ${t('Equations · 2D & 3D Lab', 'สมการ · ห้องทดลอง 2D & 3D')}`}
                    </span>
                    <span className="subtopic-nav-card__cta">
                      <span>{t('Open chapter', 'เปิดบทเรียน')}</span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Bottom Topic Pagination (Prev / Next Subject Topic) */}
      <footer className="topic-pagination">
        {prevTopic ? (
          <Link
            to={`/subjects/${subject.id}/${prevTopic.id}`}
            className="topic-pagination-link topic-pagination-link--prev"
          >
            <span className="topic-pagination-dir">
              <ArrowLeftIcon size={14} />
              <span>{t('Previous topic', 'บทเรียนก่อนหน้า')}</span>
            </span>
            <span className="topic-pagination-title">{prevTopic.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic && (
          <Link
            to={`/subjects/${subject.id}/${nextTopic.id}`}
            className="topic-pagination-link topic-pagination-link--next"
          >
            <span className="topic-pagination-dir">
              <span>{t('Next topic', 'บทเรียนถัดไป')}</span>
              <ArrowRightIcon size={14} />
            </span>
            <span className="topic-pagination-title">{nextTopic.title}</span>
          </Link>
        )}
      </footer>
    </div>
  );
}
