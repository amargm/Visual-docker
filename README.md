# Dockside — Curriculum v2

A mobile-first, static learning map and browser-based practice lab for the Docker and Kubernetes curriculum.

## Start here

Open the GitHub Pages home page and choose **Start learning**. This opens L1, First container, in the interactive Run lab. Use **Resume** to return to the last implemented level you visited (currently L1–L15). You can also select any curriculum level to read its problem statement, concepts introduced and recall prerequisites.

## Run locally

Open `index.html` in a browser. No package installation or build step is required. The Run lab is available at `lab.html`; the image-building labs are `build.html` and `build-cache.html`, and the registry lab is `registry.html`, the multi-stage build lab is `multistage.html`, and the persistent-data lab is `storage.html`, the development mounts lab is `dev-tmpfs.html`, the network labs are `network.html` and `network-modes.html`, and the Compose lab is `compose.html`, the startup configuration lab is `order-config.html`, and the container security lab is `security.html`.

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

## Sprint 4 — Docker image building (L5)

- Separate interactive Build Lab so the existing L1–L4 Run Lab remains stable
- Visual build pipeline: build context → Dockerfile → ordered image layers → image tag
- Editable Dockerfile with modeled `FROM`, `WORKDIR`, `COPY`, `EXPOSE` and `CMD` instructions
- Build-context file availability and `COPY` source validation
- Simulated `docker build -t`, `docker images` and `docker history` workflow
- Layer cache reuse across repeated builds; changing an earlier instruction invalidates dependent later layers
- Build progress and cache state persist locally; no real image or registry operation occurs

> L5 is a browser-based educational model. It does not run BuildKit, create an OCI image, or contact Docker Hub.

## Sprint 5 — Fast, clean builds (L6)

- Separate L6 build-cache lab, preserving the L5 Dockerfile/image introduction
- Compare stable-first Dockerfile ordering with source-first ordering
- Simulate cache keys with parent-layer dependency, instruction and relevant input versions
- Change application source or dependency lock data independently and inspect invalidation
- Editable `.dockerignore` patterns and build-context inclusion/exclusion
- Context-size estimate, excluded-file report and layer-by-layer cache visualization
- Simulated `docker build` and `docker history`; no real BuildKit or npm execution

> L6 models common cache behavior for learning. Actual cache decisions can depend on builder implementation, file metadata and instruction semantics.


## Sprint 6 — Share an image (L7)

- Separate interactive registry lab with a visual flow from Machine A → registry → Machine B
- Simulated `docker tag`, `docker login`, `docker push`, `docker pull`, `docker images` and `docker logout`
- Separate local image stores for two machines and a remote registry tag store
- Registry-qualified image references, repository paths and tags
- Mission checks for tagging, pushing and pulling the same image reference
- State persists locally in the browser; no external registry or credentials are used

> L7 is a local educational simulation. It does not contact Docker Hub or any real registry, authenticate a real account, upload image layers, or create a real image. The training login uses no password.


## Sprint 7 — Multi-stage builds (L8)

- Separate interactive lab comparing a single-stage image with a multi-stage Dockerfile
- Stage names and `COPY --from=STAGE` artifact transfer
- Stage-by-stage analysis showing intermediate build work versus the final runtime stage
- Illustrative final-image size comparison and estimated build-only content excluded
- Simulated `docker build`, `docker images` and `docker history`
- Resume and curriculum level links include L8; lab state persists locally

> L8 is a focused educational model, not a Docker builder. Image sizes are illustrative estimates; no npm command runs and no real image is created. Real image size depends on base images, installed packages, copied artifacts and build choices.


## Sprint 8 — Persistent data (L9)

- Separate interactive storage lab contrasting a container's writable layer with an independently managed named volume
- Create, mount, inspect, list and remove the modeled `app-data` volume
- Write a file into the mounted volume, remove the container, create a replacement and read the same file
- Compare named-volume lifecycle with container lifecycle; explain bind mounts and anonymous-volume removal behavior
- Simulated `docker volume`, `docker run`, `docker exec`, `docker rm` and `docker ps`
- Storage state persists locally in the browser; L9 is included in curriculum navigation and Resume

> L9 is a local educational simulation. It does not create host files, invoke Docker, or persist data outside this browser's local storage. The mission focuses on named volumes; bind mounts are introduced for comparison.


## Sprint 9 — Development and temporary data (L10)

- Separate interactive lab comparing a host bind mount with a container tmpfs mount
- Edit a modeled host source file and read the updated content from the running container without rebuilding
- Write temporary data to tmpfs, restart or stop/start the container, and observe that the tmpfs data is cleared
- Visual host → bind mount → container flow plus a separate in-memory tmpfs area
- Simulated `docker run`, `docker exec`, `docker stop`, `docker start`, `docker rm` and `docker inspect`
- Local browser persistence for the exercise state; L10 is included in curriculum navigation and Resume

> L10 is an educational browser simulation. It does not mount real host paths or allocate real tmpfs memory. tmpfs data is modeled as temporary and cleared on container stop/restart; actual runtime details depend on Docker and host configuration.


## Sprint 10 — Container networking (L11)

- Visual three-service topology: web, api and db attached to a user-defined bridge network
- Model Docker DNS name resolution for web → api and api → db requests
- Distinguish internal container-to-container traffic from host access through published ports
- Simulated `docker network create/ls/inspect/rm`, `docker run`, `docker exec`, `docker port` and `docker ps`
- Mission checks service reachability by name and host access after publishing `8080:80`
- State persists locally in the browser; L11 is included in curriculum navigation and Resume

> L11 is a browser simulation, not a Docker daemon or live network. It focuses on user-defined bridge networking and does not cover overlay networks, DNS edge cases, firewall rules or real packet flow. Network removal is blocked while modeled containers remain attached, matching Docker's lifecycle constraint.


## Sprint 11 — Other network modes (L12)

- Interactive visual comparison of bridge, host, none and overlay network modes
- Inspect how host namespace sharing differs from bridge isolation and loopback-only networking
- Model multi-host overlay networking and its Swarm context
- Simulated `docker run --network`, `docker network create --driver overlay`, `docker network ls/inspect` and `docker inspect`
- Mission records observations for all four modes; L12 is included in curriculum navigation and Resume
- State persists locally in the browser

> L12 is an educational simulation, not a Docker daemon. Host-mode support varies by platform (Linux Engine is the baseline; Docker Desktop behavior depends on version). Overlay networking is modeled for a Swarm context and does not create real multi-host connectivity.


## Sprint 12 — Describe it once (L13)

- New interactive Compose lab with an editable multi-service YAML example for web, API and database services
- Lightweight training parser validates the services block, dependency references and self-dependencies; the lab clearly states it is not a complete YAML parser
- Visual project topology renders service containers, published ports, the project default network and declared named volumes
- Simulated `docker compose config`, `up -d`, `ps`, `logs`, `stop`, `start` and `down` lifecycle
- Mission checks one-file service definition, project startup, inspection and teardown
- Explains project-scoped resources, service-name discovery, named-volume retention, and why `depends_on` alone does not guarantee readiness
- L13 is linked from the curriculum map and Resume; exercise state persists in browser local storage

> L13 is an educational browser simulation. It does not parse arbitrary Compose YAML, invoke Docker Compose, create containers, networks or volumes, or contact registries. The simplified parser recognizes a focused subset of common Compose fields. Real Compose behavior depends on the Compose specification and runtime configuration.


## Sprint 13 — Order and configuration (L14)

- New interactive lab: `order-config.html`
- Added an interactive startup-race simulation comparing short-form `depends_on`, long-form `condition: service_healthy`, and application retry behavior
- Visualizes database process startup, healthcheck success, API waiting, connection failure and recovery
- Editable Compose dependency example with a focused validator for the healthcheck and healthy condition
- Runtime environment resolver for APP_ENV, API_PORT, DB_HOST and a redacted DB_PASSWORD value
- Mission tracks startup ordering, readiness strategy, dependency configuration and environment resolution
- L14 is linked from the curriculum map and Resume; lab state persists in browser local storage

> L14 is an educational browser simulation. It does not start real containers or verify a real database healthcheck. The configuration checker validates a focused example, not the complete Compose specification. Real secret management and readiness behavior depend on the deployment environment and application.

## Remaining curriculum work

Interactive Build, Connect, Assemble and harden, Kubernetes, Operations and Capstone lessons are not yet implemented. Their curriculum outlines and checkpoint integrated tasks are visible in the map.


## Sprint 14 — Safe to ship? (L15)

- New interactive container security lab: `security.html`
- Visualizes the application process, container isolation controls and shared host-kernel boundary
- Interactive runtime hardening controls for non-root identity, Linux capabilities, read-only root filesystem, no-new-privileges and seccomp
- Generates an illustrative `docker run` command from the selected settings
- Five-check hardening mission with local progress persistence
- L15 is linked from the curriculum map and Resume

> L15 is an educational browser simulation. It does not run Docker, inspect the host, scan images or enforce kernel controls. The checks are a focused learning baseline, not a production security certification. Validate required capabilities, writable paths, seccomp behavior and runtime policy against the actual workload.


## Sprint 15 — Immersive lesson entry (L1 template)

- Added a reusable lesson sequencer for Hook → Reveal → Watch → Predict → Try → Mission → Debrief
- Added a letter-by-letter ghost terminal with token annotations and scene-linked command execution
- Added Story / Real scene labels, term tags, metaphor limits, and collapsed Go deeper notes
- Added three-rung guided practice, performance history, prediction tracking, and a test-out route with missed-concept review
- Added picture-based debrief recall and saved missed scene cards for later Run-level warm-ups
- L1 now begins with the “Works on my machine” hook and teaches container, image, terminal, port publishing, detached mode and container naming before the Launch-Day Website mission
- Added `js/lessons/lesson.schema.json` and `LESSON_AUTHORING.md` for authoring and acceptance criteria

> L1 is the first authored lesson and the reusable template. L2–L29 still need their lesson scripts. The engine and labs remain browser-based simulations, not a real Docker daemon. Live browser visual and keyboard QA is still required before calling every acceptance criterion complete.


## Learning workspace layout

The learning stage uses three persistent desktop panes:

1. **Docker canvas** — the shared visual scene that explains concepts and reacts to commands.
2. **Terminal** — the real interactive simulator terminal. Ghost demonstrations appear above it; practice commands are entered and executed here.
3. **Lab context** — the current explanation, term tags, metaphor limits, hints, prediction choices and instructions.

The three panes collapse into a vertical sequence on narrow screens. The end-of-stage project/mission is a separate view: leaving the learning workspace restores the full lab workspace and its mission brief. The mission is not a fourth learning pane.
