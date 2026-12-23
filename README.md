# START Munich Website CMS

Sanity Content Studio powering the content for the START Munich website.

**Agents and contributors:** read [`AGENTS.md`](AGENTS.md) first. It covers the commands CI runs,
schema conventions, how schema changes reach `startmunich/website`, deploys and the rules for this
public repo.

## Getting started

Node comes from `.nvmrc` (`fnm use` or `nvm use`).

```bash
npm ci
npm run dev
```

The Studio runs at [http://localhost:3333](http://localhost:3333).

## Project layout

- `schemaTypes/` — Sanity document and field definitions for the site's content models (`documents/`, `shared/`)
- `sanity.config.ts` — Studio configuration (project, dataset, plugins)
- `sanity.cli.ts` — CLI configuration (project, dataset, TypeGen + schema extraction)
- `sanity.types.ts` — TypeScript types generated from the schema (via TypeGen)
- `.husky/pre-commit` — runs `lint-staged` to format staged files with Prettier on every commit
- `.husky/commit-msg` — checks the commit message with commitlint (Conventional Commits)

## Common commands

| Command                  | Description                                  |
| ------------------------ | -------------------------------------------- |
| `npm run dev`            | Start the Studio locally                     |
| `npm run build`          | Build the Studio for production              |
| `npm run typecheck`      | Typecheck with `tsc`                         |
| `npm run lint`           | Lint with ESLint                             |
| `npm run format:check`   | Check formatting with Prettier               |
| `npm run deploy`         | Deploy the Studio (CI does this on merge)    |
| `npm run deploy-graphql` | Deploy the GraphQL API                       |
| `npm run typegen`        | Regenerate `sanity.types.ts` from the schema |

## Deploys

Every merge to `main` deploys the Studio and its schema to
[startmunich.sanity.studio](https://startmunich.sanity.studio) through
`.github/workflows/deploy.yml`, after CI passes. Nobody needs to run `npm run deploy` by hand.

## Content models

The dataset contains editorial content types (e.g. posts, authors, member stories). The exact schema is evolving, so refer to `schemaTypes/` for the current definitions.

## Development notes

- Code is formatted with Prettier (config in `package.json`); formatting is enforced on commit via `lint-staged`.
- Linting via ESLint (see `eslint.config.mjs`).
