# Local PostgreSQL troubleshooting

Reservyn uses PostgreSQL through Prisma. This guide covers common local setup problems on Windows and macOS. Start with the Docker path if you do not want to manage a local PostgreSQL service.

## Recommended setup with Docker

From the repository root:

```bash
docker compose up -d
cp .env.example .env
```

On Windows PowerShell, copy the example file with:

```powershell
Copy-Item .env.example .env
```

Keep `DATABASE_URL` in `.env` aligned with `docker-compose.yml`. The default local value is:

```env
DATABASE_URL="postgresql://reservyn:reservyn_dev@localhost:5432/reservyn?schema=public"
```

Then generate the Prisma client and apply migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

## Check that PostgreSQL is reachable

If Docker is used:

```bash
docker compose ps
docker compose logs postgres
```

The `postgres` service should be running and port `5432` should be published to the host. If the container exits, read the last log lines before changing credentials. A common cause is an existing volume created with a different `POSTGRES_PASSWORD`.

If PostgreSQL is installed directly, test the connection with `psql` when it is available:

```bash
psql "postgresql://reservyn:reservyn_dev@localhost:5432/reservyn"
```

Adjust the user, password, host, port and database name to match your `.env` file.

## Windows

### Service is not running

1. Open Services from the Start menu.
2. Find the PostgreSQL service for the installed version.
3. Start it, or restart it if it is already running.
4. Retry `npx prisma migrate dev`.

From an elevated PowerShell prompt, service names can be listed with:

```powershell
Get-Service *postgres*
```

### Port 5432 is already in use

Check which process is listening:

```powershell
netstat -ano | findstr :5432
```

If another PostgreSQL install or Docker container owns the port, either stop that process or change the host port in `docker-compose.yml` and update `DATABASE_URL` to use the same port.

### Password authentication failed

Confirm that the password in `DATABASE_URL` matches the local `postgres` user or the user named in the URL. For Docker, remember that changing `POSTGRES_PASSWORD` after the volume has been created does not change the password stored in that volume. Use the original password, change it inside PostgreSQL, or remove the local volume if you do not need its data:

```powershell
docker compose down -v
docker compose up -d
```

Removing the volume deletes the local database data.

## macOS

### Homebrew service is not running

If PostgreSQL was installed with Homebrew:

```bash
brew services list
brew services start postgresql@16
```

Use the version suffix shown by `brew services list` on your machine. To restart it:

```bash
brew services restart postgresql@16
```

### Port 5432 is already in use

Check the listening process:

```bash
lsof -nP -iTCP:5432 -sTCP:LISTEN
```

Stop the conflicting service, or map Docker to another host port and update `DATABASE_URL` to match.

### Role or database does not exist

Create the database expected by `DATABASE_URL`, or update the URL to a database that exists:

```bash
createdb reservyn
```

If the role in the URL does not exist, create it with the password used in `.env`, or change the URL to your local PostgreSQL user.

## Prisma errors

### Environment variable not found: DATABASE_URL

Make sure `.env` exists in the repository root and contains `DATABASE_URL`. Restart the dev server after editing `.env`.

### Cannot reach database server

Check these items in order:

1. PostgreSQL or the Docker `postgres` service is running.
2. The host and port in `DATABASE_URL` match the running server.
3. No other process is using the same port.
4. The database name in the URL exists.
5. The user and password in the URL are correct.

### Migrations fail after switching databases

Run `npx prisma generate` again, then `npx prisma migrate dev`. If you changed `DATABASE_URL` to a fresh database, migrations need to be applied to that database before the app can use it.

## Still stuck

Open an issue with your operating system, whether you used Docker or a direct PostgreSQL install, the exact command that failed, and the error text. Do not include real passwords or production connection strings.
