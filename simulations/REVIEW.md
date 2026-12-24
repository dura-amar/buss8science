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
