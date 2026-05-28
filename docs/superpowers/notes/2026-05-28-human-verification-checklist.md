# Human verification checklist — 2026-05-28

Run `pnpm dev`, open http://localhost:4321 and verify each item. If any fails, file an issue or open a follow-up branch.

- [ ] Boot lines flash for ~600ms then disappear; ASCII logo visible.
- [ ] Cursor block is blinking in the prompt.
- [ ] Type `help` and press Enter → grouped help text renders.
- [ ] Type `experience` → page scrolls to Experience section.
- [ ] Type `projects` → page scrolls to Projects.
- [ ] Type `skills` → scroll + bars are animated.
- [ ] Type `skills --all` → the all-chips block appears under bars.
- [ ] Type `about` → scroll to About.
- [ ] Type `contact` → scroll to Contact; click `[copy]` → toast shows.
- [ ] Type `open github` → new tab opens to github.com/chrisgoac.
- [ ] Type `theme` → palette cycles to amber, then ice, then phosphor.
- [ ] Type `lang en` → topbar/buttons and section content flip to English; `lang es` flips back.
- [ ] Type `matrix` → matrix overlay shows for 5s, dismissable on click.
- [ ] Type `sudo anything` → "permission denied: nice try."
- [ ] Type `vim` → editor wars line in amber.
- [ ] Type `rm -rf /` → red panic screen, dismissable, leaves "just kidding 🤘" in output (only once).
- [ ] Type `flibble` → command not found line in red.
- [ ] Press ↑ after sending a command → recalled.
- [ ] Type `hel` then Tab → autocompletes to `help`.
- [ ] Press ⌘K (or Ctrl+K) → palette modal opens; type `sk`, Enter on `skills` → scrolls.
- [ ] Click chip "experience" in hero → scrolls.
- [ ] Tab key reaches the skip link (visible focus phosphor).
- [ ] Resize to 375px wide → ASCII becomes small logo; prompt still usable; experience stacks vertically.
- [ ] Reduced motion (DevTools → Rendering → Emulate `prefers-reduced-motion`) → no boot animation, no bar animation, no cursor blink animation.
- [ ] Lighthouse: open production preview (`pnpm preview`), run DevTools → Lighthouse. Targets: 100/100/100/100. Acceptable: ≥95 perf.
