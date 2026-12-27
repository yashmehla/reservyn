# Frequently asked questions

## What is Reservyn?

Reservyn is an open source auction marketplace for India. It is designed for pre-owned, collectible, and surplus items, with transparent pricing and buyer protection as core goals.

## Who can use Reservyn?

Buyers can browse and bid on listed items. Sellers can list items for auction. Contributors can run the project locally and help improve the marketplace, documentation, and tests.

## How does bidding work?

Each auction has a starting price, a current highest bid, and an end time. A new bid must be higher than the current highest bid. When the auction ends, the highest valid bid wins, subject to the marketplace rules in the app.

## What happens if I am outbid?

You can place a higher bid before the auction ends, or stop bidding. Check the auction page for the current price and remaining time before bidding again.

## How do I run Reservyn locally?

Clone the repository, install dependencies with `npm install`, copy `.env.example` to your local environment file, and follow the database setup in the README. Then start the development server with `npm run dev`.

## Which technologies does Reservyn use?

The project uses Next.js, TypeScript, Prisma, and Vitest. Docker Compose configuration is included for local services.

## How do I run the tests?

Install dependencies, configure the test environment as described in the README or contributing guide, and run the test command from `package.json`, such as `npm test`.

## Where should I report a bug?

Open a GitHub issue with the steps to reproduce the problem, what you expected, what happened, and your browser or local environment details. Do not post passwords, tokens, payment details, or private user data.

## Where should I report a security issue?

Follow the process in `SECURITY.md` instead of opening a public issue with exploit details.

## How can I contribute?

Read `CONTRIBUTING.md`, pick an open issue or propose a small improvement, and open a pull request with a clear summary and test notes. Documentation fixes and focused tests are welcome.
