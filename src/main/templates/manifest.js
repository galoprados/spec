// Structural sequencing only (id + order). Human-facing title/summary text lives in
// phaseText.js, one dictionary per language, so it can be localized independently.
//
// Order follows the official recommended sequence for production features: checklist runs after
// plan (not right after clarify) because the technical plan surfaces spec gaps a checklist written
// earlier would miss. converge is a closing loop after implement — see converge.md.
module.exports = [
  { id: 'constitution', order: 1 },
  { id: 'specify', order: 2 },
  { id: 'clarify', order: 3 },
  { id: 'plan', order: 4 },
  { id: 'checklist', order: 5 },
  { id: 'tasks', order: 6 },
  { id: 'analyze', order: 7 },
  { id: 'implement', order: 8 },
  { id: 'converge', order: 9 },
];
