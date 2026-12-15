# Vault

A storage-themed gallery where members upload images and save favorites. This classroom starter uses a Node.js HTTP server, MongoDB, and a browser interface built with HTML, CSS, and JavaScript.

![Vault front page running locally](docs/front-page.png)

## What you can do

- Create an account, update a profile, and approve connections to a private profile.
- Publish posts and replies, upload captioned images, and save gallery favorites.
- Browse the bundled audio catalog and play free tracks or premium previews.

Try it first: Upload an image, save it as a favorite, and find it in the saved view. New databases start with an empty user feed. The screenshot shows the front page during a local smoke test.

## Run locally

Use Node.js 22.9 or newer. Fork and clone the repo, then run these commands from its root.

```sh
npm ci
npm run check
npm start
```

Open [http://localhost:3000](http://localhost:3000). The first launch downloads a MongoDB binary if needed. The local data directory is `.app-data/`. To use an existing MongoDB deployment, copy `.env.example` to `.env` and set `MONGODB_URI`. Use a unique practice password and sample content.

## Deploy your fork on Render

1. In MongoDB Atlas, create a cluster and a database user with read/write access to the classroom database. Open **Connect → Drivers** and copy the MongoDB connection string. Fill in the database password and URL-encode reserved characters. [Atlas driver connection guide](https://www.mongodb.com/docs/atlas/driver-connection/)
2. In Render, choose **New → Web Service** and link your GitHub fork. Select the `main` branch and the **Node** runtime. Leave the root directory blank, set the build command to `npm ci --omit=dev`, and set the start command to `npm start`. [Render web service guide](https://render.com/docs/web-services)
3. Add the environment variables below in the Render dashboard. Keep the connection string in Render's environment settings. The server uses Render's port and public HTTPS URL automatically.
4. Open the new service's **Connect → Outbound** tab. Add its outbound CIDR ranges to the Atlas project's **IP Access List**. Redeploy if the first attempt failed while access was pending. [Render outbound IPs](https://render.com/docs/outbound-ip-addresses)
5. Open the service's HTTPS URL, make a practice account, and publish a sample post. Sign in again after a restart to confirm Atlas retained it. You can open `/api/session` to check that the server answers.

| Render environment variable | Value |
| --- | --- |
| `NODE_VERSION` | `24.22.1` |
| `BIND_HOST` | `0.0.0.0` |
| `MONGODB_URI` | Your Atlas driver connection string |
| `MONGODB_DATABASE` | `vault` or your assigned database name |

Optional: set `APP_ORIGIN` to the exact HTTPS origin if you use a verified custom domain. Leave the Stripe settings unset for the classroom activity.

## Project layout

| Path | Purpose |
| --- | --- |
| `server.mjs` | HTTP routes, MongoDB setup, sessions, and media handling |
| `dist/` | Browser app and bundled sample media |
| `private-media/` | Audio recordings served through the playback entitlement check |
| `docs/front-page.png` | Actual browser capture of the front page |
| `.env.example` | Environment variable template |

If Render cannot detect a port, confirm `BIND_HOST` and check the startup logs. If MongoDB times out, check the Atlas IP access list and connection string. If the site loads but form submissions return 403, check that the hostname in the address bar matches the configured origin.
