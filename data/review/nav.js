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
// ─────────────────────────────────────────────────────────────

export const REVIEW_CHAPTERS = [
  // ─ Unit 1: MATLAB Environment ─
  { unit: 1, id: 'environment-basics', topic: 'environment-basics', title: 'The MATLAB Desktop & Basic Commands', keywords: ['command window', 'command history', 'workspace', 'current folder', 'help', 'pwd', 'dir', 'path', 'clc', 'clear', 'who', 'whos', 'save', 'load', 'delete', 'quit', 'exit', 'case sensitive'] },
  { unit: 1, id: 'variables-scripts', topic: 'variables-scripts', title: 'Variables, Calculations & Script Files', keywords: ['variables', 'ans', 'semicolon', 'assignment', 'comments', 'script', 'm-file', 'calculator', 'order of operations', 'abs', 'sqrt', 'exp', 'log', 'log10', 'gamma', 'ideal gas law', 'pi'] },

  // ─ Unit 2: Built-In Functions ─
  { unit: 2, id: 'math-functions', topic: 'math-functions', title: 'Math Functions & Function Syntax', keywords: ['function syntax', 'arguments', 'outputs', 'sqrt', 'log', 'log10', 'exp', 'rem', 'round', 'floor', 'ceil', 'fix', 'gcd', 'lcm', 'isprime', 'sin', 'sind', 'radians', 'degrees'] },
  { unit: 2, id: 'data-analysis', topic: 'data-analysis', title: 'Data Analysis Functions', keywords: ['max', 'min', 'mean', 'median', 'mode', 'std', 'sort', 'sortrows', 'cumsum', 'column dominant', 'transpose', 'size', 'numel'] },
  { unit: 2, id: 'random-numbers', topic: 'random-numbers', title: 'Random Numbers', keywords: ['rand', 'randn', 'uniform', 'gaussian', 'normal distribution', 'scaling', 'mean', 'standard deviation', 'random integers'] },

  // ─ Unit 3: Matrix Operations ─
  { unit: 3, id: 'creating-matrices', topic: 'creating-matrices', title: 'Creating Vectors & Matrices', keywords: ['matrix', 'row vector', 'column vector', 'brackets', 'colon operator', 'linspace', 'transpose', 'concatenation', 'merge vectors'] },
  { unit: 3, id: 'matrix-indexing', topic: 'matrix-indexing', title: 'Accessing & Modifying Elements', keywords: ['indexing', 'element', 'row', 'column', 'submatrix', 'colon', 'assignment', 'a(2,3)'] },
  { unit: 3, id: 'matrix-arithmetic', topic: 'matrix-arithmetic', title: 'Matrix & Element-wise Arithmetic', keywords: ['matrix multiplication', 'element-wise', '.*', './', '.\\', '.^', 'left division', 'right division', 'inverse', 'scalar'] },
  { unit: 3, id: 'matrix-functions', topic: 'matrix-functions', title: 'Built-In Matrix Functions', keywords: ['size', 'sum', 'max', 'min', 'find', 'zeros', 'ones', 'eye', 'diag', 'identity matrix'] },

  // ─ Unit 4: Plotting ─
  { unit: 4, id: 'basic-plots', topic: 'basic-plots', title: 'The plot Command', keywords: ['plot', 'x y vectors', 'equal length', 'step size', 'element-wise', '.^', 'function plot', 'points', 'segments', 'nomenclature'] },
  { unit: 4, id: 'line-specifiers', topic: 'line-specifiers', title: 'Line Specifiers & Log Plots', keywords: ['line specifier', 'linespec', 'line style', 'marker', 'color', 'dashed', 'dotted', 'semilogx', 'semilogy', 'loglog', 'logarithmic axis', 'power law', 'exponential'] },
  { unit: 4, id: 'multiple-curves', topic: 'multiple-curves', title: 'Multiple Curves & Formatting', keywords: ['hold on', 'hold off', 'multiple curves', 'title', 'xlabel', 'ylabel', 'legend', 'axis', 'axis limits', 'subplot', 'formatting'] },

  // ─ Unit 5: User-Defined Functions ─
  { unit: 5, id: 'function-files', topic: 'function-files', title: 'Function M-Files', keywords: ['function', 'function line', 'm-file', 'file name', 'current folder', 'help', 'multiple inputs', 'multiple outputs', 'isvarname', 'not enough input arguments'] },
  { unit: 5, id: 'variable-scope', topic: 'variable-scope', title: 'Local & Global Variables', keywords: ['local variable', 'global', 'scope', 'workspace', 'input argument', 'side effect'] },
  { unit: 5, id: 'anonymous-functions', topic: 'anonymous-functions', title: 'Anonymous Functions & Handles', keywords: ['anonymous function', '@', 'function_handle', 'function handle', 'integral', 'cell array', 'captured variable'] },

  // ─ Unit 6: Selection Statements & Loops ─
  { unit: 6, id: 'selection-statements', topic: 'selection-statements', title: 'Logical Conditions & if Statements', keywords: ['relational operators', 'logical operators', 'if', 'elseif', 'else', 'and', 'or', 'not', '==', '~=', 'array comparison', 'condition', 'any', 'all'] },
  { unit: 6, id: 'loops', topic: 'loops', title: 'for and while Loops', keywords: ['for', 'while', 'loop index', 'accumulate', 'preallocate', 'break', 'continue', 'infinite loop', 'factorial', 'repetition'] },
  { unit: 6, id: 'loop-patterns', topic: 'loop-patterns', title: 'Loops with Conditions: Counting & Filtering', keywords: ['counter', 'count', 'classify', 'filter', 'rem', 'if inside loop', 'screening', 'invalid data', 'bacteria', 'accumulation'] },

  // ─ Unit 7: Case Study: Biosignal Processing ─
  { unit: 7, id: 'signal-fundamentals', topic: 'signal-fundamentals', title: 'Biosignals, Sampling & Aliasing', keywords: ['biosignal', 'ecg', 'emg', 'fmri', 'amplitude', 'period', 'frequency', 'hertz', 'continuous', 'discrete', 'sampling rate', 'sampling period', 'shannon-nyquist', 'nyquist', 'aliasing', 'time domain', 'time vector'] },
  { unit: 7, id: 'fourier-analysis', topic: 'fourier-analysis', title: 'Frequency Domain & the Fourier Transform', keywords: ['fourier transform', 'inverse fourier transform', 'dft', 'fft', 'fft', 'ifft', 'frequency domain', 'spectrum', 'magnitude', 'abs', 'symmetry', 'frequency vector', 'filter', 'low pass', 'high pass', 'bandpass', 'bandstop', 'powerline interference', 'noise'] },
  { unit: 7, id: 'intro-to-ml', topic: 'intro-to-ml', title: 'What Is Machine Learning?', keywords: ['machine learning', 'artificial intelligence', 'ai', 'deep learning', 'neural network', 'perceptron', 'supervised', 'unsupervised', 'reinforcement', 'classification', 'regression', 'features', 'labels'] },
  { unit: 7, id: 'ml-preprocessing', topic: 'ml-preprocessing', title: 'Preparing Data for Machine Learning', keywords: ['preprocessing', 'feature extraction', 'missing values', 'nan', 'isnan', 'z-score', 'normalize', 'scaling', 'training set', 'test set', 'randperm', 'rms'] },
  { unit: 7, id: 'iris-classifier', topic: 'iris-classifier', title: 'A First Classifier with the Iris Data', keywords: ['iris', 'fisher', 'classifier', 'k-nearest neighbors', 'knn', 'fitcknn', 'predict', 'cvpartition', 'confusion matrix', 'accuracy', 'classification learner'] },

  // ─ Unit 8: Introduction to Numerical Methods ─
  { unit: 8, id: 'linear-systems', topic: 'linear-systems', title: 'Solving Linear Systems', keywords: ['linear systems', 'a*x = b', 'matrix form', 'inv', 'inverse', 'left division', 'backslash', 'gaussian elimination', 'identity matrix', 'determinant', 'singular'] },
  { unit: 8, id: 'interpolation', topic: 'interpolation', title: 'Interpolation', keywords: ['interpolation', 'interp1', 'linear interpolation', 'spline', 'cubic spline', 'extrapolation', 'nan', 'xnew'] },
  { unit: 8, id: 'curve-fitting', topic: 'curve-fitting', title: 'Curve Fitting & Regression', keywords: ['curve fitting', 'regression', 'least squares', 'residual', 'polyfit', 'polyval', 'polynomial', 'sum of squared errors', 'norm', 'basic fitting'] },

  // ─ Unit 9: Case Study: A Model of the Cardiovascular System ─
  { unit: 9, id: 'circulation-anatomy', topic: 'circulation-anatomy', title: 'Anatomy of the Circulation', keywords: ['heart', 'chambers', 'valves', 'mitral', 'aortic', 'tricuspid', 'pulmonary', 'systemic circulation', 'pulmonary circulation', 'closed loop', 'systole', 'diastole', 'mod', 'cell array'] },
  { unit: 9, id: 'vessel-models', topic: 'vessel-models', title: 'Modeling Vessels: Compliance & Resistance', keywords: ['compliance', 'residual volume', 'v = v0 + cp', 'polyfit', 'resistance', 'poiseuille', 'parallel', 'series', 'pump coefficient', 'heart rate', 'rs', 'rp', 'kl', 'kr'] },
  { unit: 9, id: 'solving-the-model', topic: 'solving-the-model', title: 'Solving the Cardiovascular Model', keywords: ['system of equations', 'matrix', 'backslash', 'a\\b', 'unknowns', 'conservation of volume', 'cardiac output', 'what-if', 'hemorrhage', 'tachycardia', 'residual'] },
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
