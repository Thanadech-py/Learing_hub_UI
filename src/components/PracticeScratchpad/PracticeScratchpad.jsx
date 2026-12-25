import { useState, useEffect } from 'react';
import { useLanguage } from '../../i18n/LanguageContext.jsx';
import './PracticeScratchpad.css';

/**
 * Local-only scratchpad box for learners to draft equations and check signs
 * before opening the collapsible worked solution.
 */
export default function PracticeScratchpad({ storageKey, placeholderEn, placeholderTh }) {
  const { t } = useLanguage();
  const [notes, setNotes] = useState(() => {
    try {
      return typeof window !== 'undefined' ? localStorage.getItem(storageKey) || '' : '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      setNotes(typeof window !== 'undefined' ? localStorage.getItem(storageKey) || '' : '');
    } catch {
      setNotes('');
    }
  }, [storageKey]);

  const handleChange = (e) => {
    const value = e.target.value;
    setNotes(value);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleClear = () => {
    setNotes('');
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  return (
    <div className="practice-scratchpad">
      <div className="practice-scratchpad__head">
        <label htmlFor={storageKey} className="practice-scratchpad__label">
          {t('Scratchpad · draft your steps here', 'พื้นที่ทด · ลองตั้งสมการและคำนวณก่อนดูเฉลย')}
        </label>
        {notes && (
          <button
            type="button"
            className="practice-scratchpad__clear"
            onClick={handleClear}
          >
            {t('Clear', 'ล้าง')}
          </button>
        )}
      </div>
      <textarea
        id={storageKey}
        className="practice-scratchpad__input"
        rows={4}
        value={notes}
        onChange={handleChange}
        placeholder={t(
          placeholderEn || '1. Choose axes and sign convention...\n2. Write FBD forces / matrix A x = b...\n3. Solve and check units...',
          placeholderTh || '1. เลือกแกนและข้อตกลงเครื่องหมาย...\n2. เขียนแรงบน FBD / เมทริกซ์ A x = b...\n3. แก้สมการและตรวจหน่วย...'
        )}
      />
      <p className="practice-scratchpad__hint">
        {t(
          'Saved only in this browser. Nothing is submitted or uploaded.',
          'บันทึกไว้เฉพาะในเบราว์เซอร์นี้เท่านั้น ไม่มีการส่งข้อมูลออกภายนอก'
        )}
      </p>
    </div>
  );
}
