# Dockside lesson authoring

Every implemented level should enter through a scene-led lesson, not a mission briefing. The scene is reused across the lesson arc; each phase changes what the learner sees and does.

## Required lesson arc

1. **Hook** — a felt problem with no unexplained jargon.
2. **Reveal** — show the object, tag it with its real Docker term, then define it in plain language. Include a metaphor limit and a collapsed Go deeper note.
3. **Watch** — ghost terminal types a command and annotates its tokens while the scene changes.
4. **Predict** — picture choices are recorded before the learner sees the command result.
5. **Try** — worked, completion, then free. Advance only after success; repeated failure drops one rung.
6. **Mission** — retain the existing level mission and validate actual simulator state.
7. **Debrief** — picture-based recall. Missed scene cards are stored for later warm-ups.

## Data contract

Use `js/lessons/lesson.schema.json` for the lesson block contract. L1's worked template is `js/lessons/l1.js`. Keep lesson data separate from the simulator and do not duplicate command execution logic in the lesson runner.

Each reveal must include `id`, `sceneStep`, `caption`, `termTag`, `metaphorBreaks`, and `goDeeper`. Captions must not use a new Docker term before its term tag has introduced it. Keep captions short and focused on one idea.

## Interaction rules

- Story view and Real view must both be available.
- Back, Skip and Replay remain visible throughout the lesson.
- The terminal is simulated and safe; explain prompt, Enter, output and Clear before asking for terminal work.
- Audio stays off by default. Captions are the source of instruction.
- Keyboard operation and a 360px viewport are mandatory.
- Test out skips to the mission. If the mission is not passed, offer a return to the missed concept rather than replaying the whole lesson.
- Concept state is driven by reveal, prediction and rung performance; merely opening a lesson must not mark a concept Solid.

## Acceptance checklist

- [ ] A complete beginner can finish L1 with no outside knowledge.
- [ ] No new term appears in a caption before it is shown and tagged.
- [ ] Every taught concept has a scene reveal, term tag, metaphor limit and Real view.
- [ ] Predictions are recorded before the relevant result is shown.
- [ ] Worked, completion and free rungs adapt to performance.
- [ ] Test out works and failed concepts can be revisited individually.
- [ ] Concept landscape state reflects lesson performance.
- [ ] Picture recall is saved and missed cards return in later levels as scenes.
- [ ] The lesson works silently, with keyboard only, at 360px width.

## Current implementation boundary

L1 is the first implementation/template. The engine, ghost terminal, view toggle and schema are reusable, but the remaining L2–L29 lesson scripts still need to be authored and connected. Existing labs remain browser simulations; they do not start a real Docker daemon.


## Three-pane learning workspace

Do not merge the explanation, command execution and instructions into one panel. Every lesson uses three persistent areas:

- **Docker canvas / live container map:** one and the same visual surface. Reuse the lab's actual live host/container map; never create a second explanatory diagram or replace the map with decorative concept cards. Add teaching labels beside or over the map only when they do not obscure its live state. Hook, Reveal, Watch, Predict and Try all use this same map.
- **Terminal:** the actual simulator terminal. Ghost typing is shown in this pane; Try commands must be entered and executed here so the canvas reflects the result.
- **Lab context:** concise explanation, current goal, term tags, metaphor boundary, Go deeper, choices, hints and phase controls.

Desktop uses three side-by-side panes. Tablet may use a two-column arrangement. Mobile stacks canvas, terminal and context in that order. The stage-end mission/project is a separate workspace and may use a different layout. Restore the normal lab/project workspace when the learner enters the mission; do not keep the three-pane learning chrome around it.
