import MechanicalPropertiesViz from './MechanicalPropertiesViz.jsx';

const mechanicsVizMap = {
  'mechanical-properties': MechanicalPropertiesViz,
};

export function getMechanicsOfMaterialsVisualization(topicId) {
  return mechanicsVizMap[topicId] || null;
}

export default mechanicsVizMap;
