# Windows installation and troubleshooting

This guide covers Windows 10 and Windows 11 with PowerShell.

## 1. Install prerequisites

### Required for the website

- Node.js 20 LTS or newer: <https://nodejs.org/>
- npm, included with Node.js
- Git, optional but recommended: <https://git-scm.com/download/win>

Verify in a new PowerShell window:

```powershell
node --version
npm --version
```

### Required for the full database

Choose one:

- Docker Desktop for Windows, recommended: <https://www.docker.com/products/docker-desktop/>
- PostgreSQL 16 installed directly: <https://www.postgresql.org/download/windows/>

## 2. Get the project

Open PowerShell in the folder containing `nostalgiaverse`, then:

```powershell
cd nostalgiaverse
Copy-Item .env.example .env -ErrorAction SilentlyContinue
npm install
```

If `npm install` reports an engine warning, check that `node --version` is 20 or newer.

## 3A. Run without PostgreSQL

The default `.env` uses `DEMO_MODE=true`.

```powershell
npm run dev
```

Open <http://localhost:3000>. The root redirects to `/en`.

This mode is appropriate for reviewing the design, content, search, locale switching and quizzes. It does not provide real accounts or persistent user submissions.

## 3B. Run with Docker PostgreSQL

1. Start Docker Desktop and wait until it reports that it is running.
2. In the project folder:

```powershell
docker compose up -d
docker compose ps
```

3. Wait for the `postgres` health check to become healthy, then:

```powershell
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

The default connection string is:

```text
postgresql://nostalgia:nostalgia_dev_password@localhost:5432/nostalgiaverse?schema=public
```

This password is for local development only. Change it for any shared or deployed environment.

## 3C. Run with a local PostgreSQL installation

1. Create a database and user using pgAdmin or `psql`.
2. Update `.env`:

```text
DATABASE_URL="postgresql://YOUR_USER:YOUR_PASSWORD@localhost:5432/nostalgiaverse?schema=public"
```

3. Apply the schema and seed:

```powershell
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

## 4. Verify the installation

In a second PowerShell window:

```powershell
npm run typecheck
npm test
npm run build
```

Then start the production server:

```powershell
npm run start
```

Open <http://localhost:3000/en>.

## 5. Common problems

### Port 3000 is already in use

Find the process:

```powershell
netstat -ano | findstr :3000
```

Stop it by PID:

```powershell
Stop-Process -Id <PID> -Force
```

Or use another port:

```powershell
npm run dev -- --port 3001
```

### Docker is not recognised

Start Docker Desktop, then close and reopen PowerShell. Confirm:

```powershell
docker --version
docker compose version
```

### Prisma cannot reach PostgreSQL

- Confirm Docker is running: `docker compose ps`.
- Confirm `.env` exists and has the correct `DATABASE_URL`.
- Check logs: `docker compose logs postgres`.
- Confirm no other PostgreSQL service is using port 5432.
- If the local volume is disposable, reset it with `docker compose down -v` and repeat the setup.

### Prisma Client is stale after a schema change

```powershell
npm run db:generate
```

### The build runs out of memory

Close other large applications and run:

```powershell
$env:NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

### Execution policy blocks a script

Use Command Prompt for the npm commands, or run PowerShell as your user and allow local scripts:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Only do this if it matches your organisation's security policy.

## 6. Useful local URLs

- Website: <http://localhost:3000/en>
- Bangla: <http://localhost:3000/bn>
- Urdu RTL: <http://localhost:3000/ur>
- Search: <http://localhost:3000/en/search>
- Quizzes: <http://localhost:3000/en/quizzes>
- Sitemap: <http://localhost:3000/sitemap.xml>
- Robots: <http://localhost:3000/robots.txt>
- Prisma Studio: <http://localhost:5555> after `npm run db:studio`
