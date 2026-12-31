import { db } from '../database/client.js';
import { getPhysicsTopicById } from './physicsTopics/index.js';
import physics from './subjects/physics.js';
import { getMathTopicById, getAllMathTopics } from './mathTopics/index.js';
import { getLinearAlgebraTopicById, getAllLinearAlgebraTopics } from './linearAlgebraTopics/index.js';
import { getComProgTopicById, getAllComProgTopics } from './comProgTopics/index.js';
import engineeringMechanics from './subjects/engineering-mechanics.js';
import mechanicsOfMaterials from './subjects/mechanics-of-materials.js';
import engineeringMath2 from './subjects/engineering-math-2.js';

/**
 * Universal topic resolver supporting Physics, Mathematics, Linear Algebra, and Com-Prog.
 * Queries the Markdown + YAML mini-database (`src/database/content/`) first and merges
 * with legacy JS definitions for 100% backward compatibility.
 */
export function getTopicData(subjectId, topicId) {
  let legacyTopic = null;
  if (subjectId === 'physics') {
    legacyTopic = getPhysicsTopicById(topicId);
  } else if (subjectId === 'mathematics') {
    legacyTopic = getMathTopicById(topicId);
  } else if (subjectId === 'linear-algebra') {
    legacyTopic = getLinearAlgebraTopicById(topicId);
  } else if (subjectId === 'com-prog') {
    legacyTopic = getComProgTopicById(topicId);
  }

  // If topic is explicitly disabled (e.g. mcu "In Development"), return null
  if (!legacyTopic && topicId === 'mcu') {
    return null;
  }

  const resolved = db.resolveTopicWithDb(legacyTopic, subjectId, topicId);
  if (resolved) return resolved;
  if (subjectId === 'mathematics') {
    return db.resolveTopicWithDb(null, 'engineering-math-2', topicId);
  }
  return null;
}

export function getAllTopicsForSubject(subjectId) {
  if (subjectId === 'physics') {
    return physics.topics.map(
      (tp) => db.resolveTopicWithDb(getPhysicsTopicById(tp.id), subjectId, tp.id) || tp
    );
  }
  if (subjectId === 'mathematics') {
    return [
      ...getAllMathTopics(),
      ...engineeringMath2.topics.map((tp) => db.resolveTopicWithDb(null, 'engineering-math-2', tp.id) || tp),
    ];
  }
  if (subjectId === 'linear-algebra') {
    return getAllLinearAlgebraTopics();
  }
  if (subjectId === 'com-prog') {
    return getAllComProgTopics();
  }
  if (subjectId === 'engineering-mechanics') {
    return engineeringMechanics.topics.map((tp) => db.resolveTopicWithDb(null, subjectId, tp.id) || tp);
  }
  if (subjectId === 'mechanics-of-materials') {
    return mechanicsOfMaterials.topics.map((tp) => db.resolveTopicWithDb(null, subjectId, tp.id) || tp);
  }
  if (subjectId === 'engineering-math-2') {
    return engineeringMath2.topics.map((tp) => db.resolveTopicWithDb(null, subjectId, tp.id) || tp);
  }
  return [];
}
