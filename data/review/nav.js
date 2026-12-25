// ─────────────────────────────────────────────────────────────
// Lightweight, always-loaded index of Review chapters — id, title,
// which unit/topic each covers, and search keywords. Used by
// js/views.js (Practice side, eagerly loaded) and js/app.js's search
// to show "Review this topic →" links and search hits WITHOUT
// pulling in the full chapter content (data/review/content/unitN/*.md),
// which is dynamically imported only by js/review-views.js — see the
// /learn route in app.js, same lazy-loading pattern as the sandbox.
//
// Keep this in sync by hand whenever a chapter is added/renamed in
// data/review/content/unitN/ — it deliberately mirrors id/title/unit/topic
// rather than being generated, since this repo has no build step.
//
// One chapter per existing question-bank topic (see data/units.js) —
// not a separate taxonomy — so Review and Practice always line up
// 1:1 and cross-linking needs no fuzzy matching.
//
// Empty — fill in with this course's chapters as content is added.
// ─────────────────────────────────────────────────────────────

export const REVIEW_CHAPTERS = [
];

// Course areas the Review landing page lists but that have no chapters
// yet — shown as "Coming Soon", same convention as UNITS.hasContent.
export const REVIEW_COMING_SOON = [];

export function findChapterForTopic(unitId, topicId) {
  return REVIEW_CHAPTERS.find(c => String(c.unit) === String(unitId) && c.topic === topicId) || null;
}

export function chaptersForUnit(unitId) {
  return REVIEW_CHAPTERS.filter(c => String(c.unit) === String(unitId));
}

export function reviewChapterHref(unitId, chapterId) {
  return `#/learn/unit${unitId}/${chapterId}`;
}

export function reviewUnitHref(unitId) {
  return `#/learn/unit${unitId}`;
}
