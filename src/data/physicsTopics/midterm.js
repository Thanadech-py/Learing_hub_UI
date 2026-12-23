// The Markdown database fills in the lesson for each chapter in this order.
const chapters = [
  'charge-force',
  'electric-field',
  'potential',
  'capacitors',
  'magnetic-field',
  'lorentz-force',
  'induction',
  'inductance',
  'alternating-current',
  'basic-circuits',
];

export default {
  id: 'midterm',
  title: 'Midterm Review · Electricity & Magnetism',
  level: 'Intermediate',
  subPages: chapters.map(id => ({ id })),
};
