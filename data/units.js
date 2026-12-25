// ─────────────────────────────────────────────────────────────
// Course structure for BME 1054L, Introduction to Biomedical
// Engineering Computing (FIU).
//
// This file defines ONLY metadata (units + topics). Actual
// question content lives in /data/questions/unitN.json and is
// wired up in js/bank.js. A unit/topic with no question module
// simply renders as "coming soon", nothing here needs to
// change when new units are drafted; see README.md § "Adding a
// new unit".
//
// Unit numbers follow the lecture sequence: Units 1–6 are Modules 1–6,
// Unit 7 is the Biosignal Processing case study (with a short introduction
// to machine learning), Unit 8 is the
// Numerical Methods module, and Unit 9 is the Cardiovascular System
// case study.
// ─────────────────────────────────────────────────────────────

export const DIFFICULTIES = ['beginner', 'intermediate', 'advanced', 'expert'];

export const DIFFICULTY_META = {
  beginner:     { label: 'Beginner',     short: 'BEG', cognitive: 'Remember · Understand' },
  intermediate: { label: 'Intermediate', short: 'INT', cognitive: 'Apply · Analyze' },
  advanced:     { label: 'Advanced',     short: 'ADV', cognitive: 'Analyze · Evaluate' },
  expert:       { label: 'Expert',       short: 'XPT', cognitive: 'Evaluate · Create' },
};

export const UNITS = [
  {
    id: 1,
    slug: 'unit1',
    title: 'MATLAB Environment',
    short: 'MATLAB Environment',
    description: 'Get oriented in MATLAB: the desktop windows, the Command Window as a calculator, variables, the semicolon, help, saving and loading your work, and writing script M-files.',
    objectives: [
      'Identify the Command Window, Command History, Workspace, and Current Folder and say what each one does.',
      'Create and update variables, use ans, and control output with the semicolon.',
      'Use help, who/whos, clear/clc, save/load, and pwd/dir to manage a session.',
      'Write, save, and run a script M-file with comments.',
    ],
    materials: ['Lecture 1', 'Textbook: Moore, MATLAB for Engineers, Ch. 2', 'Extra Credit Assignment: Module 1 (Bernoulli Equation)'],
    hasContent: true,
    topics: [
      { id: 'environment-basics', title: 'The MATLAB Desktop & Basic Commands', description: 'Command Window, Command History, Workspace, Current Folder, help, and the commands that manage a session.' },
      { id: 'variables-scripts',  title: 'Variables, Calculations & Script Files', description: 'Using MATLAB as a calculator, storing values in variables, the semicolon, comments, and script M-files.' },
    ],
  },
  {
    id: 2,
    slug: 'unit2',
    title: 'Built-In Functions',
    short: 'Built-In Functions',
    description: 'Use MATLAB’s library of built-in functions: function syntax, elementary math, rounding, discrete math, trigonometry, data analysis on vectors and matrices, and random numbers.',
    objectives: [
      'Read and write built-in function calls with the right inputs and outputs, including functions with multiple outputs.',
      'Apply logarithmic, exponential, rounding, discrete-math, and trigonometric functions to scalars and arrays.',
      'Use data-analysis functions (max, min, mean, median, std, sort, and others) and explain MATLAB’s column-first behavior.',
      'Generate uniform and Gaussian random numbers over a chosen range, mean, and standard deviation.',
    ],
    materials: ['Lecture 2', 'Textbook: Moore, MATLAB for Engineers, Ch. 3', 'Extra Credit Assignment: Module 2 (Snell’s Law and BME Statistics)'],
    hasContent: true,
    topics: [
      { id: 'math-functions',  title: 'Math Functions & Function Syntax', description: 'Function names, arguments, and outputs; logarithms, exponentials, rounding, discrete math, and trigonometric functions.' },
      { id: 'data-analysis',   title: 'Data Analysis Functions',          description: 'max, min, sum, mean, median, std, sort, and how MATLAB applies them column by column.' },
      { id: 'random-numbers',  title: 'Random Numbers',                   description: 'Uniform numbers with rand, Gaussian numbers with randn, and scaling both to a chosen range or distribution.' },
    ],
  },
  {
    id: 3,
    slug: 'unit3',
    title: 'Matrix Operations',
    short: 'Matrix Operations',
    description: 'Create vectors and matrices, access and change their elements, and combine them with element-by-element and true matrix operations.',
    objectives: [
      'Build row vectors, column vectors, and matrices with brackets, the colon operator, linspace, and concatenation.',
      'Access and modify single elements, rows, columns, and submatrices.',
      'Tell element-by-element operators (.*, ./, .^) from matrix multiplication and division.',
      'Use size, sum, max, min, find, zeros, ones, and eye to create and inspect matrices.',
    ],
    materials: ['Lecture 3', 'Textbook: Moore, MATLAB for Engineers, Ch. 2 and Ch. 5', 'Extra Credit Assignment: Module 3 (Matrix Question)'],
    hasContent: true,
    topics: [
      { id: 'creating-matrices', title: 'Creating Vectors & Matrices',     description: 'Brackets, the colon operator, linspace, merging vectors, and building matrices from vectors.' },
      { id: 'matrix-indexing',   title: 'Accessing & Modifying Elements',  description: 'Element, row, column, and submatrix access with (row, column) indexing and the colon.' },
      { id: 'matrix-arithmetic', title: 'Matrix & Element-wise Arithmetic', description: 'Addition, scalar multiplication, matrix multiplication, element-by-element operators, and division.' },
      { id: 'matrix-functions',  title: 'Built-In Matrix Functions',       description: 'size, sum, max, min, find, zeros, ones, and eye.' },
    ],
  },
  {
    id: 4,
    slug: 'unit4',
    title: 'Plotting',
    short: 'Plotting',
    description: 'Turn data and functions into figures: the plot command, line specifiers, logarithmic axes, multiple curves on one set of axes, subplots, and plot formatting.',
    objectives: [
      'Plot paired vectors with plot and avoid the equal-length and element-wise-operator errors.',
      'Choose a line style, marker, and color with a line specifier string.',
      'Draw multiple curves in one figure with a single plot call or with hold on / hold off.',
      'Add a title, axis labels, legend, and axis limits, and choose between linear and logarithmic axes.',
    ],
    materials: ['Lecture 4', 'Textbook: Moore, MATLAB for Engineers, Ch. 5', 'Extra Credit Assignment: Module 4 (Stress-Strain Plotting)'],
    hasContent: true,
    topics: [
      { id: 'basic-plots',       title: 'The plot Command',            description: 'Plotting paired vectors, plotting functions over a range of x, and the equal-length and element-wise rules.' },
      { id: 'line-specifiers',   title: 'Line Specifiers & Log Plots', description: 'Line style, marker, and color strings, plus semilogx, semilogy, and loglog.' },
      { id: 'multiple-curves',   title: 'Multiple Curves & Formatting', description: 'Several curves on one plot, hold on / hold off, titles, labels, legends, axis limits, and subplot.' },
    ],
  },
  {
    id: 5,
    slug: 'unit5',
    title: 'User-Defined Functions',
    short: 'User-Defined Functions',
    description: 'Write your own functions: function M-files with inputs and outputs, local and global variables, and anonymous functions and function handles.',
    objectives: [
      'Write the first line of a function M-file and follow MATLAB naming rules.',
      'Write functions with multiple inputs and multiple outputs and call them correctly.',
      'Explain local versus global variables and why a function cannot see the caller’s workspace.',
      'Create and call anonymous functions, and pass function handles to other functions.',
    ],
    materials: ['Lecture 5', 'Textbook: Moore, MATLAB for Engineers, Ch. 6', 'Extra Credit Assignment: Module 5 (User-Defined Functions)'],
    hasContent: true,
    topics: [
      { id: 'function-files',      title: 'Function M-Files',                 description: 'The function line, naming rules, one function per file, and functions with multiple inputs and outputs.' },
      { id: 'variable-scope',      title: 'Local & Global Variables',         description: 'Where a function’s variables live, why they disappear, and what the global keyword changes.' },
      { id: 'anonymous-functions', title: 'Anonymous Functions & Handles',    description: 'The @ syntax, one-expression functions, captured variables, and passing handles to other functions.' },
    ],
  },
  {
    id: 6,
    slug: 'unit6',
    title: 'Selection Statements & Loops',
    short: 'Selection & Loops',
    description: 'Control the flow of a program: relational and logical operators, if / elseif / else, for loops, while loops, and combining them to process data.',
    objectives: [
      'Evaluate relational and logical expressions on scalars and arrays.',
      'Write if, elseif, and else structures and predict which branch runs.',
      'Write for and while loops and trace their index and stopping behavior.',
      'Combine loops and conditions to count, accumulate, and filter data.',
    ],
    materials: ['Lecture 6', 'Textbook: Moore, MATLAB for Engineers, Ch. 4', 'Extra Credit Assignment: Module 6 (Bacteria Counts)'],
    hasContent: true,
    topics: [
      { id: 'selection-statements', title: 'Logical Conditions & if Statements', description: 'Relational and logical operators, array comparisons, and if / elseif / else.' },
      { id: 'loops',                title: 'for and while Loops',                description: 'Loop syntax, the loop index, accumulating results, and loop stopping conditions.' },
      { id: 'loop-patterns',        title: 'Loops with Conditions: Counting & Filtering', description: 'Looping over data with if statements to count, classify, and modify elements.' },
    ],
  },
  {
    id: 7,
    slug: 'unit7',
    title: 'Case Study: Biosignal Processing & Machine Learning',
    short: 'Biosignals & ML',
    description: 'Apply MATLAB to biosignals: amplitude, period, and frequency; continuous versus discrete signals; sampling and aliasing; and the Fourier transform as a way to see the frequencies inside a signal. A short companion section then introduces machine learning, from its history and types to a first classifier on the iris data set.',
    objectives: [
      'Describe a biosignal and read its amplitude, period, and frequency.',
      'Explain sampling rate, the Shannon-Nyquist theorem, and aliasing.',
      'Explain how a signal is built from sinusoids and what the Fourier transform reports.',
      'Compute and interpret a frequency-domain representation of a sampled signal in MATLAB.',
      'Describe what machine learning is and tell supervised, unsupervised, and reinforcement learning apart.',
      'Prepare data for a simple classifier, then train it and judge its accuracy.',
    ],
    materials: ['Lecture 7: Biosignal Processing', 'Case Study Quiz', 'Extra Credit Assignment: Module 7 (Mystery Signal)'],
    hasContent: true,
    topics: [
      { id: 'signal-fundamentals', title: 'Biosignals, Sampling & Aliasing', description: 'Time-domain characteristics, continuous versus discrete signals, sampling rate, Nyquist, and aliasing.' },
      { id: 'fourier-analysis',    title: 'Frequency Domain & the Fourier Transform', description: 'Signals as sums of sinusoids, the transform and its inverse, and reading a frequency spectrum.' },
      { id: 'intro-to-ml',         title: 'What Is Machine Learning?', description: 'Learning rules from examples, a short history, and supervised, unsupervised, and reinforcement learning.' },
      { id: 'ml-preprocessing',    title: 'Preparing Data for Machine Learning', description: 'Turning signals into features, removing missing values, scaling, and holding back a test set.' },
      { id: 'iris-classifier',     title: 'A First Classifier with the Iris Data', description: 'Nearest-neighbor classification by hand and with fitcknn, and reading a confusion matrix.' },
    ],
  },
  {
    id: 8,
    slug: 'unit8',
    title: 'Introduction to Numerical Methods',
    short: 'Numerical Methods',
    description: 'Solve systems of linear equations, estimate values between data points with interpolation, and fit lines and polynomials to data.',
    objectives: [
      'Write a linear system in matrix form A*X = B and solve it with inv or left division.',
      'Estimate values between measurements with linear and spline interpolation using interp1.',
      'Fit a line or polynomial to data with polyfit and evaluate it with polyval.',
      'Judge a fit with residuals and the sum of squared errors, and tell regression from interpolation.',
    ],
    materials: ['Lecture 8', 'Textbook: Moore, MATLAB for Engineers, Ch. 8 and Ch. 9', 'Extra Credit Assignment: Module 8 (Enzyme Reaction Rate)'],
    hasContent: true,
    topics: [
      { id: 'linear-systems',  title: 'Solving Linear Systems',    description: 'Matrix form A*X = B, the inverse method, and left division.' },
      { id: 'interpolation',   title: 'Interpolation',             description: 'Estimating y between measured points with linear and spline interpolation using interp1.' },
      { id: 'curve-fitting',   title: 'Curve Fitting & Regression', description: 'Least-squares lines and polynomials with polyfit and polyval, and judging a fit by its error.' },
    ],
  },
  {
    id: 9,
    slug: 'unit9',
    title: 'Case Study: A Model of the Cardiovascular System',
    short: 'Cardiovascular Model',
    description: 'Build a mathematical model of the circulation: the heart as a pump, vessels as compliant balloons and resistive pipes, and a system of linear equations solved in MATLAB for pressures, volumes, and cardiac flow.',
    objectives: [
      'Trace blood through the heart, the systemic circulation, and the pulmonary circulation.',
      'Fit a vessel’s volume–pressure data to V = V0 + C·P and read its compliance.',
      'Relate flow to pressure difference and resistance through small vessels.',
      'Assemble the model’s equations into matrix form and solve them in MATLAB.',
    ],
    materials: ['Lecture 9: Cardiovascular System Case Study', 'Case Study Quiz'],
    hasContent: true,
    topics: [
      { id: 'circulation-anatomy', title: 'Anatomy of the Circulation',        description: 'Heart chambers and valves, the systemic and pulmonary circuits, and the closed loop of blood flow.' },
      { id: 'vessel-models',       title: 'Modeling Vessels: Compliance & Resistance', description: 'Large vessels as compliant balloons (V = V0 + C·P) and small vessels as flow resistances (Q = ΔP / R).' },
      { id: 'solving-the-model',   title: 'Solving the Cardiovascular Model', description: 'Turning the model into a linear system and solving it with MATLAB.' },
    ],
  },
];

export function getUnit(unitId) {
  const idStr = String(unitId);
  return UNITS.find(u => String(u.id) === idStr) || null;
}

export function getTopic(unitId, topicId) {
  const unit = getUnit(unitId);
  if (!unit) return null;
  return unit.topics.find(t => t.id === topicId) || null;
}
