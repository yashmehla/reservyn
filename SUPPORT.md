# Support

Start with the README for local setup, seeded accounts, and the development workflow. The guides in `docs` cover the product and architecture in more detail.

## Reporting a problem

Search existing issues first. A useful report includes:

- the commit you are running and your Node.js version
- whether you used Docker Compose for PostgreSQL and Redis
- the role involved: buyer, seller, or admin
- the page or API route where the problem happened
- steps using seeded or invented data that reproduce it
- browser console, server, or test output with private values removed
- what you expected to happen instead

For bidding or auction timing problems, include the auction state, the bid amounts, and the times involved. For payment or payout problems, describe the state shown by Reservyn without posting payment identifiers.

## Protect private data

Never post database URLs, Redis credentials, session secrets, `.env` contents, addresses, phone numbers, payment details, or real user data. Use the seeded accounts and invented listings when sharing a reproduction.

## Feature requests

Open an issue describing the buyer, seller, or admin workflow and the outcome you need. Note any effect on bidding, payments, disputes, or trust and safety.

## Security and contributing

Report vulnerabilities by following `SECURITY.md`, not in a public issue. See `CONTRIBUTING.md` for development and pull request guidance.
