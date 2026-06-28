# bench-app-raw

Benchmark target B: same target app and same local SDS dependency as
`bench-app-cc`, without any Code Connect/Figma metadata in this repository.

- Local SDS dependency: `sds: file:../sds`
- SDS source aliases are configured in `vite.config.ts` and `tsconfig.json`
- No `figma.config.json` is included here by design

Use this target when measuring whether Codex discovers SDS from the repo and
installed dependency alone.
