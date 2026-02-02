# Lambda Studio

[Nx](https://nx.dev) monorepo for the Lambda Studio platform. [lambda-studio.uk](https://lambda-studio.uk)

Licence: Apache-2.0. Package manager: pnpm.

## Tech stack

- **Nx** 22, **pnpm**, Node 20
- **Apps:** Next.js 16, React 19; e2e with Playwright
- **Shared:** Tailwind 4, Prisma, Storybook 10, Vitest, Jest

## Repository structure

- **Apps:** `apps/platform` (Next.js application), `apps/platform-e2e` (Playwright e2e tests)
- **Packages:** `auth` (authentication), `db` (Prisma schema and client), `design` (UI components and Storybook), `editor` (screenplay/editor), `theme`, `css`, `context`, `invariant`, `isomorphic-helpers`, `testing`

## Getting started

**Prerequisites:** Node 20, pnpm.

```sh
pnpm install
```

You may need a `.env.local` (or similar) for the platform app; see app-specific config.

## Development and tasks

Run tasks via Nx: `nx run <project> <target>` or `nx run-many -t <target1> <target2> ... -p <project>`.

**Root scripts:**

| Script       | Command        | Description                          |
| ------------ | -------------- | ------------------------------------ |
| Dev          | `pnpm dev`     | Runs dev for all apps (tag:app)      |
| Build        | `pnpm build`   | Build all projects                   |
| Storybook    | `pnpm storybook` or `pnpm sb` | Design system on port 6006 |

**Common targets:** `lint`, `test`, `typecheck`, `e2e-ci`. Example: `nx run-many -t lint test build typecheck`.

## Nx reference

- **Run tasks:** `nx <target> <project-name>`. Targets are inferred or defined in `project.json` / `package.json`. [Run tasks](https://nx.dev/features/run-tasks)
- **Project graph:** `npx nx graph`
- **TypeScript project references:** Nx keeps `tsconfig.json` project references in sync. Run `nx sync` manually, or `nx sync:check` in CI. [nx sync](https://nx.dev/reference/nx-commands#sync)
- **Versioning and release:** `nx release` (use `--dry-run` to preview). [Nx release](https://nx.dev/features/manage-releases)
- **Nx Cloud:** This repo’s CI uses Nx Cloud (see `.github/workflows/ci.yml`) for remote caching, task distribution, e2e splitting, and flakiness detection. [Nx on CI](https://nx.dev/ci/intro/ci-with-nx)
- **Nx Console:** IDE extension for running tasks and generating code. [Install Nx Console](https://nx.dev/getting-started/editor-setup)

## Useful links

- [Nx workspace setup](https://nx.dev/nx-api/js)
- [Nx on CI](https://nx.dev/ci/intro/ci-with-nx)
- [Nx release](https://nx.dev/features/manage-releases)
- [Nx plugins](https://nx.dev/concepts/nx-plugins)
- [Nx community (Discord)](https://go.nx.dev/community)
