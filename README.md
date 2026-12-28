# EduPulse School Web

The school administrator frontend for admissions, staff, attendance, timetable,
subjects, exams, calendar, fees, announcements, permissions, bulk import, and
support. It is a Next.js 14 application that exports static files for Nginx.

## Run locally

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set `NEXT_PUBLIC_API_URL` in `.env` to the backend origin, without the
`/api/v1` suffix. For example: `http://127.0.0.1:8010`. The frontend API client
adds `/api/v1` to requests.

## Project map

```text
app/                 Routes and screen layouts
components/          Reusable interface pieces
hooks/               Reusable screen behavior
lib/api/client.js    Shared API transport and authentication headers
lib/api/             API operations grouped by feature
lib/api.js           Compatibility gateway used by screens
lib/auth/            Browser session storage
deploy/nginx.conf    Static site server configuration
```

### How requests flow

```text
Browser screen
  -> app/ page
  -> hooks/ for shared loading and screen behavior
  -> lib/api.js compatibility gateway
  -> lib/api/ feature method
  -> lib/api/client.js
  -> NEXT_PUBLIC_API_URL/api/v1
```

The API client adds the `/api/v1` prefix, sends the saved bearer token,
converts JSON responses, and handles expired sessions. Keep API requests in
the API modules instead of calling `fetch()` from a page. The `lib/api.js`
gateway keeps existing page imports stable while the API is organized by
feature.

### Main screen groups

- `app/login` and `app/set-password`: public account screens
- `app/(school)`: signed-in school administration screens
- `components/students`: shared student form pieces
- `components`: shared tables, navigation, badges, charts, and modals
- `lib/auth`: browser session helpers
- `hooks`: shared student, staff, and fee loading state

## Checks

```powershell
npm run lint
npm run build
```

The production build writes the static site to `out/`.

## Deployment

The GitHub Actions workflow builds on pushes and pull requests. Deployment on
`main` uses the `NEXT_PUBLIC_API_URL` repository variable and the `EC2_HOST`,
`EC2_USER`, and `EC2_SSH_KEY` repository secrets.
