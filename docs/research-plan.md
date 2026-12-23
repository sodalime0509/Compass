# Research Plan

## Goal

Identify the technical requirements for a third-party watch face to participate in OnePlus Watch 2R Smart Mode.

## Phase 1 — Static APK analysis

- Decode AndroidManifest.xml.
- Identify services, receivers, providers, permissions, metadata, and package dependencies.
- Extract and read all JavaScript assets.
- Inspect DEX for references to script engines, renderer bridges, MCU transport, and watch-face lifecycle callbacks.

## Phase 2 — Host API tracing

For each script API, record:
- Call sites in the Compass face.
- Arguments and return values.
- Whether the API is implemented in the APK or supplied by the system.
- Whether access is guarded by signature permissions, package allowlists, or vendor services.

## Phase 3 — Comparative analysis

Compare Compass with other first-party faces, especially faces that expose different complications, animations, or display modes. Identify common package metadata and shared script APIs.

## Phase 4 — Runtime observations

On the physical watch, separately document:
- Normal interactive watch-face rendering.
- Ambient / AOD rendering.
- Smart Mode behavior and transitions.
- Behavior when the watch face is changed or the display wakes.

Do not assume these modes use the same renderer.

## Phase 5 — Compatibility assessment

Classify each dependency as:
- Public Android / Wear OS API.
- Documented third-party API.
- OnePlus/Oppo vendor API.
- Privileged system-only API.
- Unknown pending further testing.

Only build a compatibility prototype after identifying the minimum required interfaces.
