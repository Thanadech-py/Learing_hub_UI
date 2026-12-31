const batchModules = import.meta.glob('./batches/*.json', {
  eager: true,
  import: 'default',
});

const guidedMap = new Map();

for (const batch of Object.values(batchModules)) {
  const items = Array.isArray(batch) ? batch : [];
  for (const item of items) {
    if (item?.subjectId && item?.id) {
      guidedMap.set(`${item.subjectId}/${item.id}`, item);
    }
  }
}

export function getGuidedLesson(subjectId, topicId) {
  return guidedMap.get(`${subjectId}/${topicId}`) || null;
}

export function getAllGuidedLessons() {
  return Array.from(guidedMap.values());
}

export default guidedMap;
