# Dockside — Curriculum v2

A mobile-first, static learning map and browser-based practice lab for the Docker and Kubernetes curriculum.

## Run locally

Open `index.html` in a browser. No package installation or build step is required. The Run lab is available at `lab.html`.

## GitHub Pages

The repository is configured to publish from the `main` branch root. Every push to `main` updates the site; allow a few minutes for Pages to publish.

## Sprint 1 — Landscape foundation

- Full 61-concept landscape across 12 domains
- All 29 levels and seven checkpoints represented
- Concept detail with curriculum placement and Ahead / Learning / Solid state
- Local progress persistence in browser storage
- Checkpoint progress view with per-domain coverage and integrated task
- Responsive layout and light/dark theme

## Sprint 2 — Docker Run (L1–L4)

- Browser-based simulated Docker CLI with a stateful container world
- L1: `docker run`, detached mode, names and `docker ps`
- L2: logs, exec, stop, start and container lifecycle
- L3: port publishing and environment variables
- L4: memory limits, inspect/stats and container isolation concepts
- Guided missions, hints, command examples, live container inspector and completion checks
- Direct links from L1–L4 in the curriculum map to the matching lab level

> The lab is an educational simulator, not a Docker daemon. It does not pull images, create real containers, or consume host resources.

## Later sprints

Spaced-review scheduling, checkpoint quizzes, Docker Build/Connect/Assemble labs, Kubernetes labs, operations and capstone work remain planned.
