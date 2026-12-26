# Troubleshooting

This guide covers common local setup problems for Reservyn.

## The app does not start

- Confirm Node.js 20 or newer is installed with `node --version`.
- Run `npm install` again if dependencies are missing.
- Check that port 3000 is free, or start the app on another port.

## Database errors

- Copy `.env.example` to `.env` and check `DATABASE_URL`.
- Run `npx prisma migrate dev` after changing the schema.
- Run `npx prisma generate` if the Prisma client looks out of date.

## Checks fail before a pull request

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` locally, then fix the first error shown.

## Still stuck

Open an issue with your Node.js version, the command you ran, and the full error message. Do not share secrets from your `.env` file.
