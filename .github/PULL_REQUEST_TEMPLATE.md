## Summary

<!-- What does this PR do? 1-3 bullet points. -->

-

## Changes

<!-- List the files changed and why. -->

-

## Security checklist

- [ ] No new IPC channels added without zod validation in `src/main/ipc.ts`
- [ ] No file paths supplied by the renderer
- [ ] No new external network calls introduced
- [ ] `nodeIntegration`, `contextIsolation`, and `sandbox` settings unchanged
- [ ] CSP not loosened

## Test plan

<!-- How did you verify this works? -->

- [ ] `npm start` runs without errors
- [ ] Manual smoke test: add text item, add todo item, check/uncheck, restart app and confirm persistence

## Notes

<!-- Anything else the reviewer should know? -->
