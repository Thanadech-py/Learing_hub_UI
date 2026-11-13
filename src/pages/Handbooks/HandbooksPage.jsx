import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  getHandbooksSummary,
  triggerDirectDownload,
} from '../../data/handbooksRegistry.js';
import {
  useDynamicHandbooks,
  resolveSubjectMeta,
} from '../../services/googleDriveSync.js';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import SubjectIcon from '../../components/SubjectCard/SubjectIcon.jsx';
import {
  BookmarkIcon,
  BookOpenIcon,
  ChevronDownIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileTextIcon,
  FlaskIcon,
  RefreshCwIcon,
  SearchIcon,
  ShieldCheckIcon,
  XIcon,
} from '../../components/Icons/UiIcons.jsx';
import './HandbooksPage.css';

const SUBJECT_ACCENTS = {
  physics: '#38bdf8',
  'linear-algebra': '#a78bfa',
  'com-prog': '#34d399',
  mathematics: '#f59e0b',
};

const SUBJECT_ICON_MAP = {
  physics: 'atom',
  mathematics: 'sigma',
  'linear-algebra': 'matrix',
  'com-prog': 'code',
};

const TOPIC_TITLES = {
  vectors: { en: 'Vectors', th: 'เวกเตอร์' },
  'linear-combinations': { en: 'Linear Combinations', th: 'ผลรวมเชิงเส้น' },
  matrices: { en: 'Matrices', th: 'เมทริกซ์' },
  'matrix-multiplication': { en: 'Matrix Multiplication', th: 'การคูณเมทริกซ์' },
  'linear-transformations': { en: 'Linear Transformations', th: 'การแปลงเชิงเส้น' },
  'systems-of-equations': { en: 'Systems of Equations', th: 'ระบบสมการเชิงเส้น' },
  determinants: { en: 'Determinants', th: 'ดีเทอร์มิแนนต์' },
  'vector-spaces': { en: 'Vector Spaces', th: 'ปริภูมิเวกเตอร์' },
  orthogonal: { en: 'Projections & Least Squares', th: 'การฉายภาพและกำลังสองน้อยที่สุด' },
  'eigenvalues-and-eigenvectors': { en: 'Eigenvalues & Eigenvectors', th: 'ไอเกนแวลูและไอเกนเวกเตอร์' },
  diagonalization: { en: 'Diagonalization & Powers', th: 'การแปลงทแยงมุมและเลขยกกำลัง' },
  'symmetric-matrices': { en: 'Symmetric & Spectral', th: 'เมทริกซ์สมมาตรและทฤษฎีบทสเปกตรัม' },
  'positive-definite': { en: 'Positive Definite Matrices', th: 'เมทริกซ์โพซิตีฟเดฟินิต' },
  svd: { en: 'Singular Value Decomposition (SVD)', th: 'การแยกค่าเอกฐาน (SVD)' },
  kinematics: { en: 'Kinematics', th: 'จลนศาสตร์' },
  'newtons-laws': { en: "Newton's Laws", th: 'กฎของนิวตัน' },
  'work-and-energy': { en: 'Work & Energy', th: 'งานและพลังงาน' },
  momentum: { en: 'Momentum', th: 'โมเมนตัม' },
  'circular-motion': { en: 'Rotational Dynamics', th: 'พลศาสตร์การหมุน' },
  elasticity: { en: 'Elasticity & Modulus', th: 'ความยืดหยุ่นและมอดุลัส' },
  'fluid-mechanics': { en: 'Fluid Mechanics', th: 'กลศาสตร์ของไหล' },
  oscillations: { en: 'Oscillations', th: 'การแกว่งกวัด' },
  waves: { en: 'Waves & Sound', th: 'คลื่นและเสียง' },
  thermodynamics: { en: 'Thermodynamics', th: 'อุณหพลศาสตร์' },
  'units-and-measurement': { en: 'Units & Measurement', th: 'หน่วยและมิติ' },
  'c-programming': { en: 'C Programming', th: 'การเขียนโปรแกรมภาษา C' },
  'py-programming': { en: 'Python Programming', th: 'การเขียนโปรแกรมภาษา Python' },
  'number-systems': { en: 'Number Systems', th: 'ระบบจำนวน' },
  'algebraic-expressions': { en: 'Algebraic Expressions', th: 'นิพจน์พีชคณิต' },
  functions: { en: 'Functions', th: 'ฟังก์ชัน' },
  trigonometry: { en: 'Trigonometry', th: 'ตรีโกณมิติ' },
  limits: { en: 'Limits', th: 'ลิมิตและความต่อเนื่อง' },
  derivatives: { en: 'Derivatives', th: 'อนุพันธ์' },
  integrals: { en: 'Integrals & Integration', th: 'ปริพันธ์และเทคนิคการอินทิเกรต' },
};

const LA_SERIES_ROADMAP = [
  { code: 'LA-01', id: 'la-01-vectors', labelEn: '01 Vectors', labelTh: '01 เวกเตอร์' },
  { code: 'LA-02', id: 'la-02-solving-elimination', labelEn: '02 Elimination', labelTh: '02 การกำจัดเกาส์' },
  { code: 'LA-03', id: 'la-03-vector-spaces', labelEn: '03 Subspaces', labelTh: '03 ปริภูมิย่อย' },
  { code: 'LA-04', id: 'la-04-determinants', labelEn: '04 Determinants', labelTh: '04 ดีเทอร์มิแนนต์' },
  { code: 'LA-05', id: 'la-05-linear-transformations', labelEn: '05 Transforms', labelTh: '05 การแปลงเชิงเส้น' },
  { code: 'LA-06', id: 'la-06-diagonalization', labelEn: '06 Diagonalization', labelTh: '06 เมทริกซ์ทแยงมุม', isNew: false },
  { code: 'LA-07', id: 'la-07-symmetric-spectral', labelEn: '07 Symmetric & Spectral', labelTh: '07 เมทริกซ์สมมาตร', isNew: false },
  { code: 'LA-08', id: 'la-08-positive-definite', labelEn: '08 Positive Definite', labelTh: '08 โพซิตีฟเดฟินิต', isNew: false },
  { code: 'LA-09', id: 'la-09-svd', labelEn: '09 SVD & Pseudoinverse', labelTh: '09 ค่าเอกฐาน SVD', isNew: false },
];

function renderSubjectTabIcon(subjectId) {
  const iconName = SUBJECT_ICON_MAP[subjectId];
  if (iconName) {
    return <SubjectIcon name={iconName} size={15} />;
  }
  return <BookOpenIcon size={15} />;
}

export default function HandbooksPage() {
  const { lang, t } = useLanguage();
  const isThai = lang === 'th';

  const {
    catalog,
    discoveredSubjects,
    isSyncing,
    syncNow,
  } = useDynamicHandbooks();

  const [selectedSubject, setSelectedSubject] = useState('all');
  const [langFilter, setLangFilter] = useState('all'); // 'all' | 'th' | 'en'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState({});

  const summary = useMemo(() => getHandbooksSummary(catalog), [catalog]);

  const subjectsFilterList = useMemo(() => {
    const allTab = {
      id: 'all',
      labelEn: 'All releases',
      labelTh: 'เอกสารทั้งหมด',
      count: catalog.length,
    };

    const dynamicTabs = discoveredSubjects.map((sub) => ({
      id: sub.id,
      labelEn: sub.labelEn,
      labelTh: sub.labelTh,
      count: catalog.filter((h) => h.subjectId === sub.id).length,
      accent: sub.accent,
    }));

    return [allTab, ...dynamicTabs];
  }, [catalog, discoveredSubjects]);

  const filteredHandbooks = useMemo(() => {
    let list = catalog;

    if (selectedSubject !== 'all') {
      list = list.filter((h) => h.subjectId === selectedSubject);
    }

    if (langFilter === 'th') {
      list = list.filter((h) => h.editions?.th?.available);
    } else if (langFilter === 'en') {
      list = list.filter((h) => h.editions?.en?.available);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (h) =>
          (h.code && h.code.toLowerCase().includes(q)) ||
          h.title.toLowerCase().includes(q) ||
          h.titleTh.toLowerCase().includes(q) ||
          h.description.toLowerCase().includes(q) ||
          h.descriptionTh.toLowerCase().includes(q) ||
          h.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return list;
  }, [catalog, selectedSubject, langFilter, searchQuery]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allFilteredExpanded =
    filteredHandbooks.length > 0 && filteredHandbooks.every((h) => Boolean(expandedIds[h.id]));

  const handleToggleAll = () => {
    if (allFilteredExpanded) {
      setExpandedIds({});
    } else {
      const next = {};
      filteredHandbooks.forEach((h) => {
        next[h.id] = true;
      });
      setExpandedIds(next);
    }
  };

  const scrollToHandbook = (id) => {
    if (selectedSubject !== 'all' && selectedSubject !== 'linear-algebra') {
      setSelectedSubject('linear-algebra');
    }
    setExpandedIds((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('handbook-strip--highlight');
        setTimeout(() => el.classList.remove('handbook-strip--highlight'), 2200);
      }
    }, 100);
  };

  const showLaRoadmap = selectedSubject === 'all' || selectedSubject === 'linear-algebra';

  return (
    <div className="handbooks-page">
      {/* Breadcrumb Navigation */}
      <nav className="handbooks-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">{t('Home', 'หน้าหลัก')}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{t('Reference Handbooks', 'คลังเอกสารสรุป')}</span>
      </nav>

      {/* Hero Header */}
      <header className="handbooks-hero">
        <div className="handbooks-hero__top-row">
          <div className="handbooks-hero__badge">
            <FileTextIcon size={14} />
            <span>{t('Google Drive archive · Direct PDF downloads', 'คลังเอกสาร Google Drive · ดาวน์โหลด PDF โดยตรง')}</span>
          </div>
          <div className="handbooks-telemetry">
            <span className="handbooks-telemetry__chip">
              <strong>{summary.totalVolumes}</strong> {t('Volumes', 'เล่ม')}
            </span>
            <span className="handbooks-telemetry__chip handbooks-telemetry__chip--th">
              <span className="handbooks-lang-code">TH</span>
              <strong>{summary.thCount}</strong> {t('Thai PDFs', 'ภาษาไทย')}
            </span>
            <span className="handbooks-telemetry__chip handbooks-telemetry__chip--en">
              <span className="handbooks-lang-code">EN</span>
              <strong>{summary.enCount}</strong> {t('English PDFs', 'ภาษาอังกฤษ')}
            </span>
            <button
              type="button"
              className="handbooks-telemetry__sync-btn"
              onClick={() => syncNow(true)}
              disabled={isSyncing}
              title={t(
                'Sync latest folders and PDF handbooks from Google Drive',
                'ซิงก์โฟลเดอร์วิชาและไฟล์ PDF ล่าสุดจาก Google Drive'
              )}
            >
              <RefreshCwIcon size={14} />
              <span>
                {isSyncing
                  ? t('Syncing...', 'กำลังซิงก์...')
                  : t('Sync Drive', 'ซิงก์ Drive')}
              </span>
            </button>
          </div>
        </div>

        <h1 className="handbooks-hero__title">
          {t('Reference Handbooks', 'คลังเอกสารสรุปและคู่มืออ้างอิง')}
        </h1>
        <p className="handbooks-hero__subtitle">
          {t(
            'Browse and download synthesized university reference handbooks in Thai (TH) or English (EN) directly from Google Drive.',
            'เลือกดาวน์โหลดเอกสารสรุปเนื้อหาแยกตามรายวิชาและภาษา (TH / EN) เชื่อมต่อโดยตรงกับคลัง Google Drive เพื่อดาวน์โหลดลงเครื่อง'
          )}
        </p>

        {/* Copyright Safety Assurance Banner */}
        <div className="handbooks-copyright-banner">
          <div className="handbooks-copyright-banner__icon">
            <ShieldCheckIcon size={18} />
          </div>
          <div className="handbooks-copyright-banner__text">
            <strong>
              {t('Original synthesized study guides', 'เอกสารสรุปที่เรียบเรียงและสังเคราะห์ขึ้นใหม่')}
            </strong>
            <p>
              {t(
                'All documents in this index are original study guides compiled for Learning Space; no raw textbook scans or proprietary slides are redistributed.',
                'เอกสารทุกฉบับเป็นคู่มือสรุปที่สังเคราะห์และเรียบเรียงขึ้นใหม่สำหรับ Learning Space ไม่มีการเผยแพร่ไฟล์สแกนตำราหรือสไลด์ต้นฉบับ'
              )}
            </p>
          </div>
        </div>

        {/* Linear Algebra Full Curriculum Roadmap Strip */}
        {showLaRoadmap && (
          <div className="la-roadmap-card">
            <div className="la-roadmap-card__header">
              <span className="la-roadmap-card__badge">
                <BookmarkIcon size={13} />
                <span>Linear Algebra series</span>
              </span>
              <h3 className="la-roadmap-card__title">
                {t('Volumes 01 to 09 and final exam review', 'แผนผังหลักสูตรพีชคณิตเชิงเส้น เล่ม 01–09 และชุดสรุปเตรียมสอบ Final')}
              </h3>
            </div>
            <p className="la-roadmap-card__desc">
              {t(
                'Select any volume below to scroll directly to its release entry and download files.',
                'เลือกเล่มที่ต้องการเพื่อเลื่อนไปยังรายการดาวน์โหลด'
              )}
            </p>
            <div className="la-roadmap-chips">
              {LA_SERIES_ROADMAP.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`la-roadmap-chip ${item.isNew ? 'la-roadmap-chip--new' : ''}`}
                  onClick={() => scrollToHandbook(item.id)}
                  title={`${isThai ? item.labelTh : item.labelEn} (${item.code})`}
                >
                  <span className="la-roadmap-chip__code">{item.code}</span>
                  <span className="la-roadmap-chip__label">{isThai ? item.labelTh : item.labelEn}</span>
                  {item.isNew && <span className="la-roadmap-chip__new-tag">{t('New', 'ใหม่')}</span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Toolbar: Subject Tabs + Search */}
      <div className="handbooks-toolbar">
        <div className="handbooks-toolbar__row">
          <div className="handbooks-subject-pills" role="tablist" aria-label="Filter by subject">
            {subjectsFilterList.map((sub) => (
              <button
                key={sub.id}
                type="button"
                role="tab"
                aria-selected={selectedSubject === sub.id}
                className={`handbooks-pill ${selectedSubject === sub.id ? 'handbooks-pill--active' : ''}`}
                onClick={() => setSelectedSubject(sub.id)}
              >
                {renderSubjectTabIcon(sub.id)}
                <span>{isThai ? sub.labelTh : sub.labelEn}</span>
                <span className="handbooks-pill__count">{sub.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="handbooks-toolbar__row handbooks-toolbar__row--sub">
          <div className="handbooks-search-box">
            <span className="handbooks-search-icon" aria-hidden="true">
              <SearchIcon size={15} />
            </span>
            <input
              type="search"
              className="handbooks-search-input"
              placeholder={t(
                'Filter by code, title, or tag',
                'กรองตามรหัส (เช่น LA-06), ชื่อเรื่อง หรือคำสำคัญ'
              )}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="handbooks-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <XIcon size={14} />
              </button>
            )}
          </div>

          <div className="handbooks-toolbar__meta-actions">
            <span className="handbooks-result-count">
              {t(
                `Showing ${filteredHandbooks.length} of ${catalog.length}`,
                `แสดง ${filteredHandbooks.length} จาก ${catalog.length} รายการ`
              )}
            </span>
            <button
              type="button"
              className={`handbooks-expand-all-btn ${allFilteredExpanded ? 'handbooks-expand-all-btn--open' : ''}`}
              onClick={handleToggleAll}
            >
              <ChevronDownIcon size={14} className="handbooks-expand-chevron" />
              <span>
                {allFilteredExpanded
                  ? t('Collapse all', 'ย่อทั้งหมด')
                  : t('Expand all', 'ขยายทั้งหมด')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Release Ledger Table */}
      {filteredHandbooks.length > 0 ? (
        <div className="handbook-ledger" role="region" aria-label="Handbooks release table">
          {/* Table Column Header Strip */}
          <div className="handbook-ledger__head" aria-hidden="true">
            <div className="handbook-ledger__col handbook-ledger__col--doc">
              {t('Title & code', 'รหัสและชื่อเอกสาร')}
            </div>
            <div className="handbook-ledger__col handbook-ledger__col--meta">
              {t('Subject & tags', 'รายวิชาและหัวข้อ')}
            </div>
            <div className="handbook-ledger__col handbook-ledger__col--size">
              {t('Editions', 'ไฟล์และจำนวนหน้า')}
            </div>
            <div className="handbook-ledger__col handbook-ledger__col--actions" />
          </div>

          {/* Release Strip Rows */}
          <div className="handbook-ledger__body">
            {filteredHandbooks.map((handbook) => {
              const isExpanded = Boolean(expandedIds[handbook.id]);
              const subjectMeta = resolveSubjectMeta(handbook.subjectId);
              const accent = SUBJECT_ACCENTS[handbook.subjectId] || subjectMeta.accent || '#38bdf8';
              const primaryTitle = isThai ? handbook.titleTh : handbook.title;
              const secondaryTitle = isThai ? handbook.title : handbook.titleTh;
              const desc = isThai ? handbook.descriptionTh : handbook.description;
              const badge = isThai ? handbook.badgeTh : handbook.badge;
              const author = isThai ? handbook.authorTh : handbook.author;
              const subjectName = isThai
                ? handbook.subjectNameTh || subjectMeta.labelTh
                : handbook.subjectName || subjectMeta.labelEn;

              const thEd = handbook.editions?.th?.available ? handbook.editions.th : null;
              const enEd = handbook.editions?.en?.available ? handbook.editions.en : null;

              return (
                <article
                  key={handbook.id}
                  id={handbook.id}
                  className={`handbook-strip ${isExpanded ? 'handbook-strip--expanded' : ''} ${
                    handbook.isNew ? 'handbook-strip--new' : ''
                  }`}
                  style={{ '--strip-accent': accent }}
                >
                  {/* Main Horizontal Strip Row */}
                  <div
                    className="handbook-strip__main"
                    onClick={() => toggleExpand(handbook.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(handbook.id);
                      }
                    }}
                  >
                    {/* Col 1: Code & Titles */}
                    <div className="handbook-strip__doc">
                      <div className="handbook-strip__code-box">
                        <span className="handbook-strip__format-badge">PDF</span>
                        <span className="handbook-strip__code">{handbook.code || 'DOC'}</span>
                      </div>
                      <div className="handbook-strip__titles">
                        <div className="handbook-strip__title-row">
                          <h2 className="handbook-strip__title">{primaryTitle}</h2>
                          {handbook.isNew && (
                            <span className="handbook-strip__new-badge">
                              {t('New', 'ใหม่')}
                            </span>
                          )}
                        </div>
                        <p className="handbook-strip__subtitle">{secondaryTitle}</p>
                      </div>
                    </div>

                    {/* Col 2: Discipline Badge & Key Tags */}
                    <div className="handbook-strip__meta">
                      <div className="handbook-strip__badges">
                        <span className="handbook-strip__subject-pill">{subjectName}</span>
                        <span className="handbook-strip__vol-pill">{badge}</span>
                      </div>
                      <div className="handbook-strip__tags-preview">
                        {handbook.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="handbook-strip__tag">
                            #{tag}
                          </span>
                        ))}
                        {handbook.tags.length > 3 && (
                          <span className="handbook-strip__tag handbook-strip__tag--more">
                            +{handbook.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Col 3: Available Editions, Pages & File Sizes */}
                    <div className="handbook-strip__sizes">
                      <div className={`handbook-strip__size-row ${thEd ? 'handbook-strip__size-row--th' : 'handbook-strip__size-row--muted'}`}>
                        <span className="handbook-strip__lang-dot">TH</span>
                        <span className="handbook-strip__size-val">
                          {thEd ? `${handbook.pages?.th ? `${handbook.pages.th}p · ` : ''}${thEd.fileSize}` : '—'}
                        </span>
                      </div>
                      <div className={`handbook-strip__size-row ${enEd ? 'handbook-strip__size-row--en' : 'handbook-strip__size-row--muted'}`}>
                        <span className="handbook-strip__lang-dot">EN</span>
                        <span className="handbook-strip__size-val">
                          {enEd ? `${handbook.pages?.en ? `${handbook.pages.en}p · ` : ''}${enEd.fileSize}` : '—'}
                        </span>
                      </div>
                    </div>

                    {/* Col 4: Drawer Toggle */}
                    <div className="handbook-strip__actions">
                      <button
                        type="button"
                        className={`handbook-expand-btn ${isExpanded ? 'handbook-expand-btn--open' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(handbook.id);
                        }}
                        aria-expanded={isExpanded}
                        title={
                          isExpanded
                            ? t('Collapse details', 'ย่อรายละเอียด')
                            : t('Expand details and files', 'ดูรายละเอียดและไฟล์เอกสาร')
                        }
                      >
                        <ChevronDownIcon size={16} className="handbook-expand-icon" />
                      </button>
                    </div>
                  </div>

                  {/* Expandable Release Notes & Mirror Drawer */}
                  {isExpanded && (
                    <div className="handbook-strip__drawer">
                      <div className="handbook-strip__drawer-grid">
                        {/* Left: Synopsis & Citation */}
                        <div className="handbook-strip__drawer-info">
                          <h3 className="handbook-strip__drawer-heading">
                            {t('Document synopsis & coverage', 'เนื้อหาครอบคลุมและรายละเอียดเอกสาร')}
                          </h3>
                          <p className="handbook-strip__drawer-desc">{desc}</p>

                          <div className="handbook-strip__citation">
                            <BookmarkIcon size={14} />
                            <span>
                              <strong>{t('Source', 'แหล่งอ้างอิง')}</strong> · {author}
                            </span>
                          </div>

                          <div className="handbook-strip__all-tags">
                            {handbook.tags.map((tag) => (
                              <span key={tag} className="handbook-strip__tag">
                                #{tag}
                              </span>
                            ))}
                          </div>

                          {/* Connected Interactive Labs */}
                          {handbook.topicIds && handbook.topicIds.length > 0 && (
                            <div className="handbook-strip__labs">
                              <span className="handbook-strip__labs-label">
                                {t('Interactive labs', 'ห้องปฏิบัติการจำลอง')}
                              </span>
                              <div className="handbook-strip__labs-list">
                                {handbook.topicIds.map((tid) => {
                                  const topicLabel = isThai
                                    ? TOPIC_TITLES[tid]?.th || tid
                                    : TOPIC_TITLES[tid]?.en || tid;
                                  return (
                                    <Link
                                      key={tid}
                                      to={`/subjects/${handbook.subjectId}/${tid}`}
                                      className="handbook-strip__lab-link"
                                    >
                                      <FlaskIcon size={13} />
                                      <span>{topicLabel}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Right: Edition Files Sub-table */}
                        <div className="handbook-strip__drawer-files">
                          <h3 className="handbook-strip__drawer-heading">
                            {t('Release files', 'ไฟล์เอกสารแยกตามภาษา')}
                          </h3>
                          <div className="handbook-file-list">
                            {thEd && (
                              <div className="handbook-file-row">
                                <div className="handbook-file-row__info">
                                  <span className="handbook-file-row__lang">
                                    TH · {t('Thai edition', 'ฉบับภาษาไทย')}
                                    {handbook.pages?.th && ` · ${handbook.pages.th} ${t('pages', 'หน้า')}`}
                                  </span>
                                  <code className="handbook-file-row__name">{thEd.filename}</code>
                                </div>
                                <div className="handbook-file-row__right">
                                  <span className="handbook-file-row__size">{thEd.fileSize}</span>
                                  <a
                                    href={thEd.downloadUrl}
                                    download={thEd.filename}
                                    onClick={(e) => triggerDirectDownload(e, thEd.downloadUrl)}
                                    className="handbook-file-row__btn handbook-file-row__btn--dl"
                                  >
                                    <DownloadIcon size={14} />
                                    <span>{t('Download', 'ดาวน์โหลด')}</span>
                                  </a>
                                  <a
                                    href={thEd.previewUrl || thEd.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="handbook-file-row__btn handbook-file-row__btn--view"
                                  >
                                    <ExternalLinkIcon size={14} />
                                    <span>{t('Open', 'เปิดอ่าน')}</span>
                                  </a>
                                </div>
                              </div>
                            )}

                            {enEd && (
                              <div className="handbook-file-row">
                                <div className="handbook-file-row__info">
                                  <span className="handbook-file-row__lang">
                                    EN · {t('English edition', 'ฉบับภาษาอังกฤษ')}
                                    {handbook.pages?.en && ` · ${handbook.pages.en} ${t('pages', 'หน้า')}`}
                                  </span>
                                  <code className="handbook-file-row__name">{enEd.filename}</code>
                                </div>
                                <div className="handbook-file-row__right">
                                  <span className="handbook-file-row__size">{enEd.fileSize}</span>
                                  <a
                                    href={enEd.downloadUrl}
                                    download={enEd.filename}
                                    onClick={(e) => triggerDirectDownload(e, enEd.downloadUrl)}
                                    className="handbook-file-row__btn handbook-file-row__btn--dl"
                                  >
                                    <DownloadIcon size={14} />
                                    <span>{t('Download', 'ดาวน์โหลด')}</span>
                                  </a>
                                  <a
                                    href={enEd.previewUrl || enEd.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="handbook-file-row__btn handbook-file-row__btn--view"
                                  >
                                    <ExternalLinkIcon size={14} />
                                    <span>{t('Open', 'เปิดอ่าน')}</span>
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="handbooks-empty">
          <div className="handbooks-empty__icon" aria-hidden="true">
            <FileTextIcon size={32} />
          </div>
          <h3>{t('No matching handbooks found', 'ไม่พบเอกสารที่ตรงกับเงื่อนไขการค้นหา')}</h3>
          <p>
            {t(
              'Try clearing your search query or switching the subject filter.',
              'ลองล้างคำค้นหา หรือเปลี่ยนตัวกรองหมวดวิชาด้านบน'
            )}
          </p>
          <button
            type="button"
            className="handbooks-empty__btn"
            onClick={() => {
              setSelectedSubject('all');
              setLangFilter('all');
              setSearchQuery('');
            }}
          >
            {t('Reset all filters', 'แสดงเอกสารทั้งหมด')}
          </button>
        </div>
      )}
    </div>
  );
}
