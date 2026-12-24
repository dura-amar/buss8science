# Phase 0–1 review checklist

## Development-team review

- [x] Static GitHub Pages structure; no framework, build step or server.
- [x] Shared page shell, language switch, observation table, conclusion gate and knowledge checks.
- [x] Seven unique Pressure simulation IDs; each loads the shared Pressure engine.
- [x] Practical activities list links only to implemented simulations.
- [x] English and Nepali interface and activity content.
- [x] Mobile-first layout, keyboard-operable native controls, visible focus and reduced-motion support.
- [ ] Test all seven simulations on a small iOS/Android screen and with keyboard-only navigation.
- [ ] Verify all formulae, units, assumed values and explanatory text.
- [ ] Confirm every procedure and observation against the printed CDC Grade 8 Science and Technology textbook, Unit 6.3.

## Teacher science review — required before release

The repository source currently gives the activity titles for 6.4–6.10, but the Pressure chapter's printed procedure pages were not available in the supplied source set during this implementation. These are conceptual interactive drafts based on the listed activity titles and standard pressure relationships; they must not be treated as textbook-verified procedures.

For each activity, the reviewing teacher should check:
1. Objective and materials against the textbook.
2. Procedure sequence and expected observations against the textbook.
3. Formulae, units, numerical assumptions and diagrams.
4. Whether the digital model accurately represents the real practical.
5. Safety wording and age appropriateness.
6. Nepali terminology and translation quality.

## Model assumptions to review

- 6.4: same-force comparison; illustrative contact areas of 1 mm² and 20 mm².
- 6.5: constant 20 N weight; illustrative contact areas of 100, 50 and 20 cm².
- 6.6: water density 1000 kg/m³, g = 9.8 m/s²; jet reach is illustrative.
- 6.7: qualitative pressure-balance illustration only.
- 6.8: conceptual cooling/condensation model; internal pressure values are illustrative. Digital model only.
- 6.9: U-tube relation Δh = ΔP/(ρg), assuming water.
- 6.10: hydrostatic pressure P = ρgh, assuming water and an idealised equivalent water column.

Do not mark Phase 1 complete for public release until the teacher review and device tests above are complete.


## Visualisation layer (follow-up enhancement)

- Pressure experiments now use responsive, original SVG illustrations for the pen, brick, water jets, inverted glass, can, manometer and submerged funnel.
- The brick illustration offers an optional Three.js 3D view, loaded only after the learner requests it. The default SVG remains available without WebGL or a third-party CDN.
- The visual layer is a small first-party JavaScript module; SVG is used as the primary rendering technology because it is crisp, accessible, lightweight and works well on mobile.
- Three.js is deliberately not loaded for every simulation. It is reserved for concepts where spatial exploration adds learning value.
- Matter.js is not included in the Pressure pilot: these activities are primarily about pressure relationships and do not need a general-purpose rigid-body physics engine. Consider it for later mechanics simulations only after defining the required physical model.
- Three.js is loaded from a version-pinned jsDelivr URL only when the optional 3D brick view is selected. A failed CDN/WebGL load leaves the 2D model usable.


## Physics-driven engine follow-up

The seven pressure models now use a first-party Canvas 2D renderer. The calculations drive the diagrams directly; no general-purpose rigid-body library is used because these experiments are governed by pressure, hydrostatics, gas behaviour and manometer relations rather than collisions.

| Activity | Model used | Important idealisation |
|---|---|---|
| 6.4 Pen contact | \\(P=F/A\\) | Contact areas are adjustable illustrative values; the drawing is not a calibrated material test. |
| 6.5 Brick on foam | \\(P=F/A\\), with \\(\\delta=(P/E)L\\) | Foam is treated as a linear elastic layer with adjustable illustrative modulus; real foam is nonlinear. |
| 6.6 Water jets | \\(P=\\rho gh\\), \\(v=\\sqrt{2gh}\\), projectile flight time and range | Ideal horizontal orifice flow, constant tank level during the short demonstration, no air resistance or viscosity. |
| 6.7 Inverted glass/card | Hydrostatic pressure difference \\(\\Delta P=\\rho gh\\) and holding force \\(F=\\Delta P A\\) | Ideal airtight seal; the leak control removes the pressure difference. |
| 6.8 Crushing can | Antoine saturation-vapour-pressure relation for water, compared with atmospheric pressure | Assumes steam has displaced most air; shell deformation is deliberately schematic, not a strength prediction. |
| 6.9 Lung manometer | \\(\\Delta h=\\Delta P/(\\rho g)\\) | Water manometer; gauge pressure is an adjustable educational input, not a medical measurement. |
| 6.10 Liquid pressure | \\(P=\\rho gh\\) and U-tube relation | Water and same-fluid manometer; ideal static fluid. |

The canvas is redrawn from the current control state, with responsive sizing and no external runtime dependency. These are physics-based educational models, not full computational-fluid-dynamics or material-failure solvers. Their diagrams must be checked against the printed textbook procedure and by a science teacher before public release.

### Remaining validation
- [ ] Run the repository validator and JavaScript syntax checks.
- [ ] Test all seven activities on iOS Safari and Android Chrome.
- [ ] Check keyboard operation, screen-reader descriptions and Nepali labels.
- [ ] Teacher review of textbook alignment, model assumptions, units and safety.
