# Contributing to Reservyn

Thank you for helping build Reservyn, an open source consumer auction portal for India. Whether you are fixing a typo, writing unit tests for proxy bidding, designing accessible components, or translating copy, your work is welcome here.

If you enjoy the project or plan to contribute, please **star the repository** on GitHub to support the community and stay updated.

Please read our [Code of Conduct](./CODE_OF_CONDUCT.md) before participating.

## How to Pick an Issue (ECWoC 2027)

1. Browse the [Issues](https://github.com/yashmehla/reservyn/issues) tab and filter by `woc-2027` along with `good first issue`, `help wanted`, or a track label (`auction-engine`, `design`, `documentation`, `testing`).
2. Read the issue description and linked docs carefully.
3. Comment `/assign` along with a brief implementation plan (which files you will update, your approach, and how you will test it) to get auto-assigned.
4. **One active issue at a time:** Contributors may hold only one open assigned issue at a time. Comment `/unassign` on an assigned issue if you need to release it, and note that issues with no linked open PR receive a reminder after 3 days and are automatically unassigned after 5 days.
5. **Daily PR limit:** Contributors may open at most 5 PRs per 24-hour window; additional PRs and unassigned PRs are closed automatically.

## Good First Issue Flow

1. Fork the repository to your GitHub account.
2. Clone your fork locally and create a feature branch from `main`.
3. Set up the project locally using the [Local Setup](#local-setup) steps below.
4. Make your changes and add or update tests.
5. Run lint, typecheck, and tests locally.
6. Open a Pull Request referencing the issue number (for example, `Fixes #12`).

## Local Setup

### Prerequisites

- Node.js 20+
- npm 10+
- Docker Desktop (optional for the initial UI/test demo, required for PostgreSQL seeding)

### Steps

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Redis is optional and can remain empty in `.env` for local development.

3. Generate the Prisma client:

   ```bash
   npm run db:generate
   ```

4. _(Optional - for database-backed work)_ Start PostgreSQL, push the schema, and seed demo data:

   ```bash
   docker compose up -d
   npm run db:push
   npm run db:seed
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Verify your changes before opening a PR:

   ```bash
   npm run lint
   npm run format:check
   npm run typecheck
   npm run test:run
   npm run build
   ```

## Branch Naming

Use clear, lowercase, hyphen-separated branch names with a type prefix:

- `feat/auction-countdown-aria`
- `fix/proxy-bid-tie-breaker`
- `docs/indian-payment-flows`
- `test/anti-sniping-edge-cases`
- `chore/eslint-rules`

## Commit Message Style

We follow Conventional Commits:

- `feat: add proxy bid tie-breaker logic`
- `fix: prevent bid below minimum increment`
- `docs: document anti-sniping extension window`
- `test: add reserve price boundary cases`
- `refactor: extract currency formatter helper`

Keep commits focused and atomic.

## Pull Request Checklist

When you open a Pull Request on GitHub, the [PR template](./.github/pull_request_template.md) will load automatically. Please fill out every section (including the **AI Usage Disclosure**) and verify:

- [ ] Your branch is up to date with `main`.
- [ ] `npm run lint` passes with zero errors.
- [ ] `npm run format:check` passes.
- [ ] `npm run typecheck` passes with zero errors.
- [ ] `npm run test:run` passes all unit tests.
- [ ] `npm run build` succeeds.
- [ ] UI changes are mobile-first, keyboard accessible, and avoid em dashes in user-facing copy.
- [ ] Screenshots or screen recordings are attached for UI changes.

## AI Usage and PR Quality Policy

AI tools are welcome here as a coding or research aid, as long as you understand every line you submit and verify it locally.

- **No unsolicited or spam PRs**: Opening bulk or AI-generated PRs without issue assignment, without reading the codebase, or without meaningful manual review is strongly discouraged.
- Unassigned PRs, off-topic PRs, or low-effort spam submitted purely for program points will be closed without merging, and repeated spam may result in a repository block.

## Testing Requirements

- All new utility functions should have unit tests under `tests/`.
- **Critical paths require extra rigor**: Code touching **bidding logic, money calculations, auction closing, or disputes** MUST include thorough unit tests (covering boundary values and invalid inputs) and will undergo extra maintainer review before merging.

## Security and Privacy Rules

- **Never commit secrets**: Do not commit `.env` files, API keys, payment gateway secrets, webhook signing secrets, or database passwords.
- **No real user data**: Never include real phone numbers, emails, addresses, PAN/Aadhaar numbers, or bank details in seed files, tests, or screenshots. Use clearly synthetic demo data only.
- **Report vulnerabilities privately**: See [SECURITY.md](./SECURITY.md).

## Non-Code Contributions Are Valued

Great open source projects need more than code. We actively welcome:

- **Documentation**: Clearer onboarding guides, architecture diagrams, and API notes.
- **Translations (i18n)**: Hindi and regional Indian language localization.
- **Design and Accessibility**: Mobile layouts, contrast checks, keyboard navigation, and screen reader labels.
- **Testing and QA**: Edge-case test cases, bug reports with reproduction steps.
- **Category Research**: Realistic Indian auction categories, condition grading standards, and increment tables.
