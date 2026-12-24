# Class 8 Science simulations

This folder contains the static, GitHub Pages simulation interface.

## Current pilot: Pressure (Unit 6.3)

The first reusable engine is `engines/pressure.js`. It powers seven activity models:

- `pressure-pen-tip` — textbook activity 6.4
- `pressure-brick-foam` — 6.5
- `pressure-water-jets` — 6.6
- `pressure-inverted-glass` — 6.7
- `pressure-crushed-can` — 6.8
- `pressure-lung-manometer` — 6.9
- `pressure-liquid-manometer` — 6.10

Open an activity with `index.html?id=<simulation-id>`. The settings are in `data/simulations.json`; the activity list links to each preview through `data/activities.json`.

## Review status

All seven entries currently use `status: "teacher-review"`. The interactive models use illustrative values and conceptual explanations; they are not transcriptions of the textbook procedure or measurements. Before changing an entry to `ready`:

1. Compare its materials, sequence, observations and conclusion with the printed CDC textbook.
2. Have a science teacher verify the science and the model's assumptions.
3. Test on a small touchscreen and with keyboard-only navigation.
4. Verify the English and Nepali wording.
5. Only then change its status to `ready`; the activity list will show **Try it** instead of **Teacher preview**.

The can activity is a conceptual pressure-difference model only. It deliberately does not instruct students to heat or crush a real can.

## Technical notes

- Plain HTML, CSS, JavaScript and inline SVG; no build step or server.
- The page loads the engine named by the selected simulation's settings.
- Observation rows are generated from student interaction; conclusions remain hidden until the student has tried a control.
- No student data is sent to a server or saved remotely.
