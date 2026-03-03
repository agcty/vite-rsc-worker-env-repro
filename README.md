# Worker Parent vs RSC-Attached Worker Repro

This repro isolates a Cloudflare Vite RSC topology issue:

- **Broken topology:** Worker runner attached to `rsc`
- **Fixed topology:** Worker is parent env, `rsc`/`ssr` are children

The check endpoint is `GET /worker-render`, implemented in Worker code.
It dynamically imports `react-dom/server` and tries to render HTML.

## Why this endpoint

When Worker runs in an `rsc` environment, `react-server` conditions leak into Worker runtime code.
In that topology, importing `react-dom/server` should fail.

When Worker is a separate parent environment, the same import should succeed.

## Setup

```bash
bun install
```

## Run (Broken)

```bash
bun run dev:broken
```

Then:

```bash
curl -i http://localhost:5173/worker-render
```

Expected: `500` with an error mentioning `react-dom/server` not supported in React Server Components.

## Run (Fixed)

```bash
bun run dev:fixed
```

Then:

```bash
curl -i http://localhost:5173/worker-render
```

Expected: `200` with JSON:

```json
{
  "ok": true,
  "topology": "fixed",
  "html": "<section>Worker render is available.</section>"
}
```

## Topology Switch

`vite.config.ts` uses `REPRO_TOPOLOGY`:

- `broken` -> `viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] }`
- `fixed` -> `viteEnvironment: { name: "worker", childEnvironments: ["rsc", "ssr"] }`

## Issue Context

This repro is intended to accompany discussion on:

- https://github.com/cloudflare/workers-sdk/issues/12722

The repro demonstrates that topology alone changes Worker runtime behavior for `react-dom/server`.
