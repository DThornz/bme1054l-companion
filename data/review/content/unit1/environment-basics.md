---
id: environment-basics
unit: 1
title: The MATLAB Desktop & Basic Commands
kicker: Unit 1 · MATLAB Environment
summary: What MATLAB is, the four main parts of the desktop, and the commands that manage a session: help, pwd, dir, path, clc, clear, who, whos, save, load, and delete.
minutes: 9
---
## What MATLAB Is

MATLAB is short for **MAT**rix **LAB**oratory. It is a tool for numerical analysis, matrix computation, control system design, linear system analysis, design, and visualization. Almost every field of engineering uses it to write programs quickly and solve problems, and researchers use it to build software for specialized applications. The course follows Holly Moore's *MATLAB for Engineers*; the first reading is Chapter 2, which introduces the terminology used here.

Software is free for FIU students through the university's MathWorks portal, and any recent version of MATLAB works for this course.

## The Four Parts of the Main Window

When MATLAB opens, the main window is divided into four main parts. The exact layout depends on your version, but the roles stay the same.

| Window | What it does |
| --- | --- |
| Command Window | Shows the command prompt `>>`. You type commands here to tell MATLAB what to do. |
| Command History | Lists the commands you ran in the current and previous sessions. Click one to recall it. |
| Workspace | Keeps track of the variables you have defined and lets you view, change, and plot their values. |
| Current Folder | The folder where your files are stored and can be accessed. |

:::callout kind="remember" title="Remember"
Each window has its own job. Clearing the Command Window text does not remove variables from the Workspace, and neither one erases the Command History.
:::

## Getting Help and Knowing Where You Are

MATLAB has a built-in help function. Type `help` by itself to see a list of help topics, or type `help` followed by a topic name for help on that topic. For example, `help save` shows how to save your work.

The **working directory** (the Current Folder) is where you save files and variables. Type `pwd` ("print working directory") in the Command Window to display it, and `dir` to list the files and folders in it.

```matlab
help save      % help on the save command
pwd            % show the current folder
dir            % list files and folders in the current folder
```

MATLAB commands are **case sensitive**. `clc` works, but `CLC` does not, and a variable `X` is a different variable from `x`.

## Basic Session Commands

These are the commands from the lecture table.

| Command | Description |
| --- | --- |
| `quit` / `exit` | Quits the MATLAB program. `exit` has the same function as `quit`. |
| `dir` | Lists the files and folders in the current folder. |
| `path` | Displays the MATLAB search path, which is stored in `pathdef.m`. |
| `clc` | Clears the Command Window. |
| `clear` | Clears all variables from the workspace. |
| `delete` | Deletes a file, for example `delete myzvar.mat`. |
| `who` | Lists, in alphabetical order, all variables in the active workspace. |
| `whos` | Lists the same variables with their sizes and types. |

:::callout kind="mistake" title="Common mistake"
Typing `clc` and expecting your variables to disappear. `clc` only clears the text in the Command Window; the Workspace still holds every variable. Use `clear` to remove variables.
:::

## Saving, Loading, and Deleting Your Work

Three commands let you keep your variables between sessions. `save filename` writes the workspace variables to a file called `filename.mat`; `load filename` brings the saved variables back; and `delete filename.mat` removes the saved file. Include the `.mat` extension with `delete`.

The lecture example follows these steps:

```matlab
x = 3;
save myzvar        % workspace variables -> myzvar.mat
clear              % the workspace is now empty
dir                % myzvar.mat appears in the list
load myzvar.mat    % x is back in the workspace
delete myzvar.mat  % the saved file is removed
```

:::eq label="Order matters"
\text{save} \;\rightarrow\; \text{clear} \;\rightarrow\; \text{dir (check)} \;\rightarrow\; \text{load} \;\rightarrow\; \text{delete}
:::

If `load` cannot find the file, the usual causes are that the Current Folder is not the folder where you saved it, or that the file was already deleted.

:::callout kind="sandbox" title="Sandbox Limitation"
Commands that touch your files, such as `save`, `load`, `delete`, and `dir`, are not supported in this browser sandbox, and `pwd`, `path`, `who`, and `whos` print nothing here. The code blocks in this chapter are for reading and copying; run them in MATLAB on your own computer.
:::

## Check Your Understanding

:::quickcheck
Q: Which command lists variable names together with their sizes and types?
A: whos. The shorter who lists the names only.
:::

:::quickcheck
Q: You ran x = 3, then the command clear. Is x still in the Workspace?
A: No. clear removes all variables from the workspace. If you had saved them first with save, load would bring them back.
:::

:::quickcheck
Q: What is the difference between quit and exit?
A: None. exit has the same function as quit, and both close MATLAB.
:::

## Practice This Topic

:::practice unit=1 topic=environment-basics
Practice: The MATLAB Desktop & Basic Commands
:::
