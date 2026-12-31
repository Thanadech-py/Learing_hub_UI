import { getPhysicsVisualization } from './physics/index.js';
import { getMathVisualization } from './math/index.js';
import { getLinearAlgebraVisualization } from './linearAlgebra/index.js';
import { getComProgVisualization } from './comProg/index.js';
import { getEngineeringMechanicsVisualization } from './engineeringMechanics/index.js';
import { getMechanicsOfMaterialsVisualization } from './mechanicsOfMaterials/index.js';
import { getEngineeringMath2Visualization } from './engineeringMath2/index.js';

/**
 * Universal visualization resolver supporting Physics, Mathematics, Linear Algebra, Com-Prog,
 * Engineering Mechanics, and Mechanics of Materials.
 */
export function getSubjectVisualization(subjectId, topicId, subTopicId) {
  if (subjectId === 'physics') {
    return getPhysicsVisualization(topicId, subTopicId);
  }
  if (subjectId === 'mathematics') {
    return getMathVisualization(topicId, subTopicId) || getEngineeringMath2Visualization(topicId);
  }
  if (subjectId === 'linear-algebra') {
    return getLinearAlgebraVisualization(topicId);
  }
  if (subjectId === 'com-prog') {
    return getComProgVisualization(topicId, subTopicId);
  }
  if (subjectId === 'engineering-mechanics') {
    return getEngineeringMechanicsVisualization(topicId);
  }
  if (subjectId === 'mechanics-of-materials') {
    return getMechanicsOfMaterialsVisualization(topicId);
  }
  if (subjectId === 'engineering-math-2') {
    return getEngineeringMath2Visualization(topicId);
  }
  return null;
}

export default getSubjectVisualization;
