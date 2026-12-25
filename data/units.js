// ─────────────────────────────────────────────────────────────
// Course structure for BME 1054L.
//
// This file defines ONLY metadata (units + topics). Actual
// question content lives in /data/questions/unitN.json and is
// wired up in js/bank.js. A unit/topic with no question module
// simply renders as "coming soon", nothing here needs to
// change when new units are drafted; see README.md § "Adding a
// new unit".
//
// UNITS is empty — fill it in with this course's unit/topic
// structure (same shape as the old BME 2740 companion this was
// copied from) as content is added.
// ─────────────────────────────────────────────────────────────

export const DIFFICULTIES = ['beginner', 'intermediate', 'advanced', 'expert'];

export const DIFFICULTY_META = {
  beginner:     { label: 'Beginner',     short: 'BEG', cognitive: 'Remember · Understand' },
  intermediate: { label: 'Intermediate', short: 'INT', cognitive: 'Apply · Analyze' },
  advanced:     { label: 'Advanced',     short: 'ADV', cognitive: 'Analyze · Evaluate' },
  expert:       { label: 'Expert',       short: 'XPT', cognitive: 'Evaluate · Create' },
};

export const UNITS = [];

export function getUnit(unitId) {
  const idStr = String(unitId);
  return UNITS.find(u => String(u.id) === idStr) || null;
}

export function getTopic(unitId, topicId) {
  const unit = getUnit(unitId);
  if (!unit) return null;
  return unit.topics.find(t => t.id === topicId) || null;
}
