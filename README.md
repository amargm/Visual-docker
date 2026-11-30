# Dockside — Curriculum v2

A mobile-first, static learning map and browser-based practice lab for the Docker and Kubernetes curriculum.

## Start here

Open the GitHub Pages home page and choose **Start learning**. This opens L1, First container, in the interactive Run lab. Use **Resume** to return to the last Run level you visited. You can also select any curriculum level to read its problem statement, concepts introduced and recall prerequisites.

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
- L1: `docker run`, detached mode, names, port/env/memory options and restart policies (including `--restart=POLICY`), plus `docker ps`
- L2: logs, exec, stop, start and container lifecycle
- L3: port publishing and environment variables
- L4: memory limits, inspect/stats and container isolation concepts
- Image lifecycle: simulated `docker pull`, `docker images`, `docker image inspect` and `docker rmi`
- `docker ps` supports `-a`, quiet IDs (`-q`), full IDs (`--no-trunc`) and `status`, `name` and `ancestor` filters, using either `--filter KEY=VALUE` or `--filter=KEY=VALUE` syntax
- `docker inspect` reports container state, start/finish timestamps, exit code, restart count, port bindings, network details, environment and memory configuration
- Stop/start/restart and forced removal update persisted lifecycle state; `docker rm -f` models SIGKILL with exit code 137
- Restart policies are stored and shown as configuration; automatic daemon-driven restarts are not simulated
- `docker stats [CONTAINER] --no-stream` reports deterministic simulated CPU and memory estimates; stopped containers are rejected
- Container start/restart enforce host-port conflicts; cached images remain after containers are removed
- Container name lookups prefer exact names; abbreviated IDs must uniquely identify one container, otherwise the simulator reports an ambiguity instead of selecting an arbitrary match
- Damaged or non-object saved lab data is not overwritten during page startup; the safe empty lab is used until the learner makes a new change
- Guided missions, hints, command examples, live container inspector and completion checks
- Direct links from L1–L4 in the curriculum map to the matching lab level

> The lab is an educational simulator, not a Docker daemon. Image pulls and container operations are simulated locally; it does not contact registries, create real containers, or consume host resources.

## Sprint 3 — Learning entry, spaced review and checkpoints

- Prominent Start learning and Resume actions on the home screen
- Ordered curriculum path across the course parts
- Last-visited Run level is saved for Resume
- Recall warm-ups appear before levels using their prerequisite cards, plus cards missed in prior checkpoint quizzes (up to three per warm-up)
- Correct recall removes a missed card; incorrect recall keeps it in the queue for the next level
- Seven checkpoint knowledge checks with immediate explanations and saved best scores

## Sprint 4 — Docker image building (L5)\n\n- Separate interactive Build Lab so the existing L1–L4 Run Lab remains stable\n- Visual build pipeline: build context → Dockerfile → ordered image layers → image tag\n- Editable Dockerfile with modeled `FROM`, `WORKDIR`, `COPY`, `EXPOSE` and `CMD` instructions\n- Build-context file availability and `COPY` source validation\n- Simulated `docker build -t`, `docker images` and `docker history` workflow\n- Layer cache reuse across repeated builds; changing an earlier instruction invalidates dependent later layers\n- Build progress and cache state persist locally; no real image or registry operation occurs\n\n> L5 is a browser-based educational model. It does not run BuildKit, create an OCI image, or contact Docker Hub.\n\n## Sprint 5 — Fast, clean builds (L6)

- Separate L6 build-cache lab, preserving the L5 Dockerfile/image introduction
- Compare stable-first Dockerfile ordering with source-first ordering
- Simulate cache keys with parent-layer dependency, instruction and relevant input versions
- Change application source or dependency lock data independently and inspect invalidation
- Editable `.dockerignore` patterns and build-context inclusion/exclusion
- Context-size estimate, excluded-file report and layer-by-layer cache visualization
- Simulated `docker build` and `docker history`; no real BuildKit or npm execution

> L6 models common cache behavior for learning. Actual cache decisions can depend on builder implementation, file metadata and instruction semantics.

## Remaining curriculum work

Interactive Build, Connect, Assemble and harden, Kubernetes, Operations and Capstone lessons are not yet implemented. Their curriculum outlines and checkpoint integrated tasks are visible in the map.
