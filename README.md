# bench-app-raw

Benchmark target B: same target app shape as `bench-app-cc`, wired to the raw
local SDS copy with design-to-code mapping artifacts removed.

- Local SDS dependency: `sds: file:../sds-raw`
- SDS source aliases are configured in `vite.config.ts` and `tsconfig.json`
- No design-to-code mapping config is included here by design

Use this target when measuring whether Codex discovers SDS from the repo and
installed dependency alone.
