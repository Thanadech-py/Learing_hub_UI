import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import subjects from '../../data/subjects/index.js';
import { getTopicData } from '../../data/topicRegistry.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import { useTheme } from '../../theme/ThemeContext.jsx';
import { localizeSubject, localizeTopicData } from '../../i18n/thaiTranslations.js';
import LanguageSlider from '../LanguageSlider/LanguageSlider.jsx';
import SubjectIcon from '../SubjectCard/SubjectIcon.jsx';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary.jsx';
import {
  HomeIcon,
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronDownIcon,
  PanelLeftIcon,
  SearchIcon,
} from '../Icons/UiIcons.jsx';
import logoImg from '../logo/Logo.png';
import './Layout.css';

/**
 * Shared application shell featuring:
 * - Collapsible Left Navigation Sidebar (with subject tree, sub-topics, and quick filter)
 * - Toggle button to hide/show the sidebar at any time
 * - Responsive top bar with ENG / ไทย sliding language switcher
 */
export default function Layout() {
  const location = useLocation();
  const { lang, t } = useLanguage();
  const { isLight, toggleTheme, getSubjectAccent } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 960) {
      return false;
    }
    const saved = typeof window !== 'undefined' ? localStorage.getItem('ls_sidebar_open') : null;
    return saved !== null ? saved === 'true' : true;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState(() => ({
    physics: true,
    mathematics: true,
    'linear-algebra': true,
    'com-prog': false,
    'engineering-mechanics': false,
    'mechanics-of-materials': false,
    'engineering-math-2': false,
  }));

  useEffect(() => {
    try {
      localStorage.setItem('ls_sidebar_open', String(isSidebarOpen));
    } catch {
      // ignore storage errors
    }
  }, [isSidebarOpen]);

  // Automatically expand the active subject in the sidebar when navigating
  useEffect(() => {
    const parts = location.pathname.split('/').filter(Boolean);
    if (parts[0] === 'subjects' && parts[1]) {
      setExpandedSubjects((prev) => ({ ...prev, [parts[1]]: true }));
    }
  }, [location.pathname]);

  const handleMobileNavClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 960) {
      setIsSidebarOpen(false);
    }
  };

  const toggleSubjectExpand = (subjectId) => {
    setExpandedSubjects((prev) => ({
      ...prev,
      [subjectId]: !prev[subjectId],
    }));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div className={`app-shell ${isSidebarOpen ? 'app-shell--sidebar-open' : 'app-shell--sidebar-closed'}`}>
      {/* Collapsible Left Navigation Sidebar */}
      <aside
        className={`app-sidebar ${isSidebarOpen ? 'app-sidebar--open' : 'app-sidebar--closed'}`}
        aria-label="Primary Subject & Topic Navigation"
      >
        <div className="app-sidebar__top">
          <Link to="/" className="layout__logo" onClick={handleMobileNavClick}>
            <img src={logoImg} alt="Learning Space" className="layout__logo-img" />
            <div className="layout__logo-block">
              <span className="layout__logo-text">Learning Space</span>
              <span className="layout__logo-sub">
                {t('STEM Study Bench', 'ห้องทดลองเรียนรู้ STEM')}
              </span>
            </div>
          </Link>

          <button
            type="button"
            className="sidebar-hide-btn"
            onClick={() => setIsSidebarOpen(false)}
            title={t('Hide navigation sidebar', 'ซ่อนแถบเมนูด้านข้าง')}
            aria-label={t('Hide navigation sidebar', 'ซ่อนแถบเมนูด้านข้าง')}
          >
            <ChevronLeftIcon size={16} />
          </button>
        </div>

        {/* Quick Topic Search Filter */}
        <div className="app-sidebar__search">
          <div className="app-sidebar__search-wrap">
            <SearchIcon size={16} className="app-sidebar__search-icon" />
            <input
              type="search"
              className="app-sidebar__search-input"
              placeholder={t('Filter topics', 'ค้นหาบทเรียน')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t('Filter topics', 'ค้นหาบทเรียน')}
            />
          </div>
        </div>

        {/* Navigation Links Tree */}
        <nav className="app-sidebar__nav">
          <div className="sidebar-primary-links">
            <Link
              to="/"
              className={`sidebar-home-link ${location.pathname === '/' ? 'sidebar-home-link--active' : ''}`}
              onClick={handleMobileNavClick}
            >
              <span className="sidebar-link-icon">
                <HomeIcon size={16} />
              </span>
              <span>{t('All Subjects', 'หน้าหลักรวมทุกวิชา')}</span>
            </Link>

            <Link
              to="/handbooks"
              className={`sidebar-home-link ${location.pathname === '/handbooks' ? 'sidebar-home-link--active' : ''}`}
              onClick={handleMobileNavClick}
            >
              <span className="sidebar-link-icon">
                <BookOpenIcon size={16} />
              </span>
              <span>{t('Reference Handbooks', 'คลังเอกสารสรุป')}</span>
            </Link>
          </div>

          <div className="sidebar-section-label">{t('Disciplines', 'รายวิชา')}</div>

          <div className="sidebar-subjects-list">
            {subjects.map((rawSubj) => {
              const subj = localizeSubject(rawSubj, lang);
              const isSubjActive = location.pathname.startsWith(`/subjects/${subj.id}`);
              const filteredTopics = normalizedQuery
                ? subj.topics.filter(
                    (tp) =>
                      tp.title.toLowerCase().includes(normalizedQuery) ||
                      tp.description?.toLowerCase().includes(normalizedQuery)
                  )
                : subj.topics;

              if (normalizedQuery && filteredTopics.length === 0) {
                return null;
              }

              const isExpanded = normalizedQuery ? true : Boolean(expandedSubjects[subj.id]);

              return (
                <div
                  key={subj.id}
                  className={`sidebar-subject-group ${isSubjActive ? 'sidebar-subject-group--active' : ''}`}
                  style={{ '--subj-accent': getSubjectAccent(subj.id, subj.accent) }}
                >
                  <div className="sidebar-subject-header">
                    <Link
                      to={`/subjects/${subj.id}`}
                      className="sidebar-subject-link"
                      onClick={handleMobileNavClick}
                    >
                      <span className="sidebar-subject-icon">
                        <SubjectIcon name={subj.icon} size={16} />
                      </span>
                      <span className="sidebar-subject-title">{subj.title}</span>
                      <span className="sidebar-subject-count">{subj.topics.length}</span>
                    </Link>
                    <button
                      type="button"
                      className="sidebar-subject-chevron"
                      onClick={() => toggleSubjectExpand(subj.id)}
                      aria-label={isExpanded ? `Collapse ${subj.title}` : `Expand ${subj.title}`}
                      aria-expanded={isExpanded}
                    >
                      <ChevronDownIcon
                        size={16}
                        className={`chevron-icon ${isExpanded ? 'chevron-icon--open' : ''}`}
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <ul className="sidebar-topics-ul">
                      {filteredTopics.map((topic, idx) => {
                        const topicPath = `/subjects/${subj.id}/${topic.id}`;
                        const isTopicActive =
                          location.pathname === topicPath ||
                          location.pathname.startsWith(`${topicPath}/`);
                        const richTopic = localizeTopicData(
                          getTopicData(subj.id, topic.id),
                          subj.id,
                          topic.id,
                          lang
                        );
                        const subPages = richTopic?.subPages || [];

                        return (
                          <li key={topic.id} className="sidebar-topic-li">
                            <Link
                              to={topicPath}
                              className={`sidebar-topic-link ${isTopicActive ? 'sidebar-topic-link--active' : ''}`}
                              onClick={handleMobileNavClick}
                            >
                              <span className="sidebar-topic-num">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="sidebar-topic-name">{topic.title}</span>
                              {topic.inDevelopment && (
                                <span className="sidebar-topic-status">
                                  {t('Draft', 'กำลังพัฒนา')}
                                </span>
                              )}
                            </Link>

                            {/* Show sub-pages when topic is active */}
                            {subPages.length > 1 && isTopicActive && (
                              <ul className="sidebar-subpages-ul">
                                {subPages.map((sp, spIdx) => {
                                  const spUrl =
                                    spIdx === 0
                                      ? topicPath
                                      : `${topicPath}/${sp.id}`;
                                  const isSpActive =
                                    spIdx === 0
                                      ? location.pathname === topicPath ||
                                        location.pathname === `${topicPath}/${sp.id}`
                                      : location.pathname === spUrl;
                                  return (
                                    <li key={sp.id}>
                                      <Link
                                        to={spUrl}
                                        className={`sidebar-subpage-link ${isSpActive ? 'sidebar-subpage-link--active' : ''}`}
                                        onClick={handleMobileNavClick}
                                      >
                                        <span className="sidebar-subpage-num">
                                          {spIdx + 1}
                                        </span>
                                        <span className="sidebar-subpage-name">{sp.title}</span>
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Mobile Backdrop when sidebar is open on small screens */}
      {isSidebarOpen && (
        <div
          className="app-sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Content Area */}
      <div className="layout">
        <header className="layout__nav">
          <div className="layout__nav-left">
            <button
              type="button"
              className="sidebar-toggle-btn"
              onClick={() => setIsSidebarOpen((open) => !open)}
              title={isSidebarOpen ? t('Hide menu', 'ซ่อนเมนู') : t('Show menu', 'เปิดเมนู')}
              aria-expanded={isSidebarOpen}
            >
              <PanelLeftIcon size={16} />
              <span>
                {isSidebarOpen
                  ? t('Hide Menu', 'ซ่อนเมนู')
                  : t('Menu', 'เมนู')}
              </span>
            </button>

            {!isSidebarOpen && (
              <Link to="/" className="layout__logo">
                <img src={logoImg} alt="Learning Space" className="layout__logo-img" />
                <span className="layout__logo-text">Learning Space</span>
              </Link>
            )}
          </div>

          <div className="layout__nav-right">
            {subjects.map((rawSubj) => {
              const s = localizeSubject(rawSubj, lang);
              const active = location.pathname.startsWith(`/subjects/${s.id}`);
              return (
                <Link
                  key={s.id}
                  to={`/subjects/${s.id}`}
                  className={`layout__top-link ${active ? 'layout__top-link--active' : ''}`}
                  style={{ '--pill-accent': getSubjectAccent(s.id, s.accent) }}
                  title={s.title}
                >
                  <span className="layout__top-dot" aria-hidden="true" />
                  <span>{s.navLabel || s.title}</span>
                </Link>
              );
            })}

            <Link
              to="/handbooks"
              className={`layout__top-link ${location.pathname === '/handbooks' ? 'layout__top-link--active' : ''}`}
              style={{ '--pill-accent': '#38bdf8' }}
            >
              <BookOpenIcon size={16} />
              <span>{t('Handbooks', 'เอกสารสรุป')}</span>
            </Link>

            {/* Global Dark / Light Theme Toggle */}
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={isLight ? t('Switch to Dark Mode', 'สลับเป็นโหมดมืด (Dark)') : t('Switch to Light Mode', 'สลับเป็นโหมดสว่าง (Light)')}
              aria-label={isLight ? t('Switch to Dark Mode', 'สลับเป็นโหมดมืด') : t('Switch to Light Mode', 'สลับเป็นโหมดสว่าง')}
              aria-pressed={isLight}
            >
              {isLight ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              <span>{isLight ? t('Light', 'สว่าง') : t('Dark', 'มืด')}</span>
            </button>

            {/* Top-of-page ENG / ไทย Slide Language Switcher */}
            <LanguageSlider />
          </div>
        </header>

        <main className="layout__main">
          <ErrorBoundary key={location.pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>

        <footer className="layout__footer">
          © {new Date().getFullYear()} Learning Space by Thxncdzch ·{' '}
          {t(
            'Interactive 2D & 3D STEM Simulations',
            'สื่อการเรียนรู้และจำลองภาพโต้ตอบ 2D & 3D ทางวิทยาศาสตร์และวิศวกรรม'
          )}
        </footer>
      </div>
    </div>
  );
}
