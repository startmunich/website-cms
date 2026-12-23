<!-- Title: Conventional Commit, e.g. `feat(schema): add event document type`. It becomes the squash commit. -->

## What and why

## How it was verified

<!-- Commands run, Studio screens checked (`npm run dev`), screenshots for Studio UI changes. "Not verified" is an acceptable answer — say so. -->

## Checklist

- [ ] `npm run typecheck && npm run lint && npm run format:check && npm run build` pass locally
- [ ] Schema changed? `npm run typegen` was run and `schema.json` + `sanity.types.ts` are committed
- [ ] Schema changed? The matching query/projection change in `startmunich/website` is linked (or
      not needed)
- [ ] Renamed or removed a field? Existing documents are migrated, or the website tolerates the old
      shape
- [ ] No tokens, emails or member data in code, fixtures or this PR (the repo is public)
