---
name: progress-gantt
description: Make a progress Gantt chart as Board JSON. Use it for task plans, current work, and project status.
---

# Progress Gantt (進捗ガント作成)

Make a clean Gantt chart in grayish blue. Use the real task data. Never guess a time, owner, or status.

## Input

Read the project title, total hours, current hour, and task list. Each task or task group has a label, owner, start hour, end hour, status, and count. Use `done`, `active`, or `pending` for the status. Use count 1 for one task. A group must have one status. Keep the input order. Ask for missing data.

Make a JSON object with these keys:

- title: project name
- hours: total hours
- now: current hour
- tasks: list of objects with label, owner, start, end, status, count

Convert "complete" to done, "in progress" to active, and "not started" to pending. Copy all other data exactly. Do not add tasks. Do not set progress by the clock.

## Output

Run `node skills/progress-gantt/scripts/build.mjs < input.json` from the repo. It returns a JSON array of Board JSON pages. Use every page. Each page has the same project progress. A page shows up to 8 groups. Keep each label on one line; split a group or shorten the label with the user's approval if needed. Never hide data.

The chart uses a 1200 x 675 canvas, a pale time grid, and a NOW line. Done is light gray (#D9DEE3), active is blue (#587E9E), and pending is dark grayish blue (#283F55). Do not assign colors to owners. Use the count of done tasks divided by the total count for progress.
