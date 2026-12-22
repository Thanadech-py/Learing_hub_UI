import { createElement } from 'react';
import ForceDecomposition2DViz from './ForceDecomposition2DViz.jsx';
import MomentAboutPoint2DViz from './MomentAboutPoint2DViz.jsx';
import VectorCrossProduct3DViz from './VectorCrossProduct3DViz.jsx';
import EquilibriumLinearAlgebraViz from './EquilibriumLinearAlgebraViz.jsx';

function DistributedLoadViz() {
  return createElement(EquilibriumLinearAlgebraViz, { defaultTab: 'distributed' });
}

const engineeringMechanicsVizMap = {
  'foundations-and-fbd': ForceDecomposition2DViz,
  '2d-forces': ForceDecomposition2DViz,
  '2d-moments': MomentAboutPoint2DViz,
  '3d-vector-tools': VectorCrossProduct3DViz,
  'structures-and-loading': DistributedLoadViz,
  'linear-algebra-bridge': EquilibriumLinearAlgebraViz,
  'formula-sheet-and-practice': MomentAboutPoint2DViz,
};

export function getEngineeringMechanicsVisualization(topicId) {
  return engineeringMechanicsVizMap[topicId] || null;
}

export default engineeringMechanicsVizMap;
