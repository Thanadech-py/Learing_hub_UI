import { HashRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { ThemeProvider } from './theme/ThemeContext.jsx';
import Layout from './components/Layout/Layout.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home/Home.jsx';
import SubjectPage from './pages/Subject/SubjectPage.jsx';
import TopicPage from './pages/Topic/TopicPage.jsx';
import HandbooksPage from './pages/Handbooks/HandbooksPage.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';

/**
 * Routes (using HashRouter for GitHub Pages & static hosting compatibility)
 *   /#/                               → Home (subject list)
 *   /#/subjects/:subjectId            → Subject page (topic list), e.g. /#/subjects/physics
 *   /#/subjects/:subjectId/:topicId   → Dedicated Topic page with interactive lab & equations
 */
function MidtermLegacyRedirect() {
  const { subTopicId } = useParams();
  return <Navigate to={`/subjects/physics/${subTopicId || 'charge-force'}`} replace />;
}

function Math2LegacyRedirect() {
  const { topicId } = useParams();
  return <Navigate to={`/subjects/mathematics/${topicId || ''}`} replace />;
}

export default function App() {
  return (
    <ThemeProvider>
    <LanguageProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="handbooks" element={<HandbooksPage />} />
            <Route path="subjects/:subjectId" element={<SubjectPage />} />
            <Route path="subjects/physics/midterm" element={<Navigate to="/subjects/physics/charge-force" replace />} />
            <Route path="subjects/physics/midterm/:subTopicId" element={<MidtermLegacyRedirect />} />
            <Route path="subjects/engineering-math-2" element={<Navigate to="/subjects/mathematics" replace />} />
            <Route path="subjects/engineering-math-2/:topicId" element={<Math2LegacyRedirect />} />
            <Route path="subjects/engineering-mechanics/foundations-and-fbd" element={<Navigate to="/subjects/engineering-mechanics/2d-particles" replace />} />
            <Route path="subjects/engineering-mechanics/2d-forces" element={<Navigate to="/subjects/engineering-mechanics/2d-particles" replace />} />
            <Route path="subjects/engineering-mechanics/2d-moments" element={<Navigate to="/subjects/engineering-mechanics/moments-point-axis" replace />} />
            <Route path="subjects/engineering-mechanics/3d-vector-tools" element={<Navigate to="/subjects/engineering-mechanics/3d-vectors-equilibrium" replace />} />
            <Route path="subjects/engineering-mechanics/structures-and-loading" element={<Navigate to="/subjects/engineering-mechanics/trusses-frames-machines" replace />} />
            <Route path="subjects/engineering-mechanics/linear-algebra-bridge" element={<Navigate to="/subjects/engineering-mechanics/2d-rigid-equilibrium" replace />} />
            <Route path="subjects/engineering-mechanics/formula-sheet-and-practice" element={<Navigate to="/subjects/engineering-mechanics" replace />} />
            <Route path="subjects/:subjectId/:topicId" element={<TopicPage />} />
            <Route path="subjects/:subjectId/:topicId/:subTopicId" element={<TopicPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </LanguageProvider>
    </ThemeProvider>
  );
}
