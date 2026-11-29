# colyapp.com

The Coly marketing website (React + Tailwind, built with craco). Pushing to
`main` builds and publishes it to GitHub Pages at https://colyapp.com.

- Waitlist, support form and the `/admin` page talk to the main Coly backend at
  `https://api.colyapp.com` (code lives in the private `Coly` repo, `backend/site_api.py`).
- `/admin` needs the `ADMIN_TOKEN` set on the Railway backend.
- Local dev: `yarn install && REACT_APP_BACKEND_URL=https://api.colyapp.com yarn start`
