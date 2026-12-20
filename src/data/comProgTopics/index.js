import cProgrammingData from './c-programming.js';
import pyProgrammingData from './py-programming.js';
import rosData from './ros.js';

const comProgTopics = [
  pyProgrammingData,
  cProgrammingData,
  rosData,
];

export function getComProgTopicById(id) {
  if (id === 'mcu') {
    return null; // Marked as In Development
  }
  return comProgTopics.find((t) => t.id === id) || null;
}

export function getAllComProgTopics() {
  return comProgTopics;
}

export default comProgTopics;
