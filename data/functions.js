// ─────────────────────────────────────────────────────────────
// MATLAB function reference for BME 1054L. Organized by the topics
// in data/units.js so the reference stays useful ahead of each
// unit's question content. Not a replacement for MATLAB's own
// documentation.
//
// Fields: name, unit (introductory unit), category, purpose,
// syntax, example, commonMistake, related (array of function names)
//
// Empty — fill in with this course's functions as content is added.
// ─────────────────────────────────────────────────────────────

export const FUNCTION_REFERENCE = [

  // ── Unit 1 ──
  { name: 'help', unit: 1, category: 'Environment', purpose: 'Displays help text for a command or topic; with no argument it lists help topics.', syntax: 'help topic', example: 'help save', commonMistake: 'Forgetting that names are case sensitive, so help SAVE may not find the topic.', related: ['who', 'whos'] },
  { name: 'pwd', unit: 1, category: 'Environment', purpose: 'Prints the current working directory (the Current Folder).', syntax: 'pwd', example: 'pwd', commonMistake: 'Assuming files are saved wherever the script lives; they go to the current folder.', related: ['dir', 'path'] },
  { name: 'dir', unit: 1, category: 'Environment', purpose: 'Lists the files and folders in the current folder.', syntax: 'dir', example: 'dir', commonMistake: 'Looking in the wrong Current Folder and concluding a saved file is missing.', related: ['pwd', 'path'] },
  { name: 'path', unit: 1, category: 'Environment', purpose: 'Displays the MATLAB search path, the list of folders MATLAB searches for files and functions.', syntax: 'path', example: 'path', commonMistake: 'Confusing path (folders searched) with pwd (the one current folder).', related: ['pwd', 'dir'] },
  { name: 'clc', unit: 1, category: 'Environment', purpose: 'Clears the text in the Command Window.', syntax: 'clc', example: 'clc', commonMistake: 'Expecting clc to remove variables; it only clears the display. Use clear for variables.', related: ['clear'] },
  { name: 'clear', unit: 1, category: 'Environment', purpose: 'Removes all variables from the workspace.', syntax: 'clear', example: "x = 3;\nclear\nwho", commonMistake: 'Calling clear when you still need the values; save them first with save.', related: ['clc', 'save', 'who'] },
  { name: 'who', unit: 1, category: 'Environment', purpose: 'Lists, in alphabetical order, the variables in the active workspace.', syntax: 'who', example: 'who', commonMistake: 'Expecting sizes and types; whos reports those.', related: ['whos', 'clear'] },
  { name: 'whos', unit: 1, category: 'Environment', purpose: 'Lists the variables in the active workspace with their sizes and types.', syntax: 'whos', example: 'whos', commonMistake: 'Reading the Bytes column as the number of elements; the Size column gives dimensions.', related: ['who', 'clear'] },
  { name: 'save', unit: 1, category: 'Environment', purpose: 'Saves workspace variables to a MAT-file in the current folder.', syntax: 'save filename', example: 'x = 3;\nsave myzvar', commonMistake: 'Saving in one folder and later trying to load from another Current Folder.', related: ['load', 'delete', 'clear'] },
  { name: 'load', unit: 1, category: 'Environment', purpose: 'Loads variables from a saved MAT-file back into the workspace.', syntax: 'load filename', example: 'load myzvar.mat', commonMistake: 'Loading old values and forgetting they can overwrite or feed into new calculations.', related: ['save', 'delete'] },
  { name: 'delete', unit: 1, category: 'Environment', purpose: 'Deletes a file, such as a saved MAT-file.', syntax: 'delete filename', example: 'delete myzvar.mat', commonMistake: 'Using delete when you meant clear; delete removes files, clear removes variables.', related: ['save', 'clear'] },
  { name: 'quit', unit: 1, category: 'Environment', purpose: 'Quits the MATLAB program; exit does the same thing.', syntax: 'quit', example: 'quit', commonMistake: 'Quitting without saving workspace variables you still need.', related: ['exit', 'save'] },
  { name: 'abs', unit: 1, category: 'Math', purpose: 'Returns the absolute value of its argument.', syntax: 'abs(x)', example: 'abs(-4.5)', commonMistake: 'Writing |x| instead of abs(x).', related: ['sqrt'] },
  { name: 'sqrt', unit: 1, category: 'Math', purpose: 'Returns the square root of its argument.', syntax: 'sqrt(x)', example: 'd_cut = sqrt(4*5000/pi)', commonMistake: 'Writing x^0.5 without parentheses around a fraction exponent.', related: ['abs', 'exp'] },
  { name: 'exp', unit: 1, category: 'Math', purpose: 'Returns e raised to the power x; exp(1) is the number e.', syntax: 'exp(x)', example: 'N = 1000*exp(0.35*6)', commonMistake: 'Writing e^x; MATLAB has no constant named e, so use exp(x).', related: ['log', 'log10'] },
  { name: 'log', unit: 1, category: 'Math', purpose: 'Returns the natural logarithm (ln) of its argument.', syntax: 'log(x)', example: 'td = log(2)/0.35', commonMistake: 'Expecting log to be base 10; use log10 for base 10.', related: ['log10', 'exp'] },
  { name: 'log10', unit: 1, category: 'Math', purpose: 'Returns the base-10 logarithm of its argument.', syntax: 'log10(x)', example: 'pH = -log10(4.0e-8)', commonMistake: 'Using log when a base-10 logarithm is required, such as for pH.', related: ['log', 'exp'] },
  { name: 'gamma', unit: 1, category: 'Math', purpose: 'Gamma function; gamma(n+1) gives n factorial for a nonnegative integer n.', syntax: 'gamma(x)', example: 'gamma(5+1)   % 5! = 120', commonMistake: 'Using gamma(n) for n!, which gives (n-1)!.', related: ['exp'] },
  { name: 'disp', unit: 1, category: 'I/O', purpose: 'Displays a value without printing its variable name.', syntax: 'disp(x)', example: 'disp(I_total)', commonMistake: 'Expecting the variable name to appear; use an unsuppressed statement for that.', related: ['whos'] },
];
