/**
 * Central allowlist of topics (and sub-topics) that genuinely benefit from 3D visualization.
 * Any topic not listed here, or explicitly marked `interactiveLab.has3D === false`,
 * renders 2D / IDE only and never mounts `Universal3DViz`.
 */
const TOPICS_WITH_3D = {
  physics: new Set([
    'kinematics',
    'newtons-laws',
    'circular-motion',
    'circular-motion-and-gravitation',
    'waves',
    'wave-foundations',
    'sound-waves',
    'fluid-mechanics',
    'thermodynamics',
  ]),
  mathematics: new Set([
    'derivatives',
    'volume-solids-revolution',
    'arc-length-surface-area',
  ]),
  'linear-algebra': new Set([
    'vectors',
    'linear-combinations',
    'systems-of-equations',
    'vector-spaces',
    'determinants',
    'linear-transformations',
    'symmetric-matrices',
    'positive-definite',
    'svd',
  ]),
  'mechanics-of-materials': new Set([
    'metallurgy-crystal-structures',
  ]),
};

export function supports3D(subjectId, topicId, subTopicId = null, currentContent = null) {
  if (currentContent?.interactiveLab?.has3D === false) {
    return false;
  }
  const allowed = TOPICS_WITH_3D[subjectId];
  if (!allowed) return false;
  if (subTopicId && allowed.has(subTopicId)) return true;
  if (topicId === 'integrals' && subjectId === 'mathematics') {
    return Boolean(subTopicId && allowed.has(subTopicId));
  }
  return allowed.has(topicId);
}

export default supports3D;
