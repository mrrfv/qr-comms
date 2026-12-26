# QR Comms Frontend

The web UI for QR Comms, built using SvelteKit.

## Getting started

### Prerequisites

- Node.js 22.17 or newer
- [pnpm](https://pnpm.io/installation)
- QR Comms backend

### Local development

1. Clone the repository, navigate to `frontend`.
2. Install dependencies with `pnpm install`.
3. Run `pnpm dev` with the `PUBLIC_WS_BASE_URL` environment variable set to the URL of your backend server, e.g.:

```bash
PUBLIC_WS_BASE_URL="ws://127.0.0.1:3005/ws" pnpm dev
```

4. Build with `pnpm build`, setting the same variable.

### Docker/Podman deployment

1. Build with `docker build --build-arg WS_BASE_URL="ws://127.0.0.1:3000/ws" -t qr-comms-frontend .`, replacing the value of `WS_BASE_URL` with the location of your backend.
2. Run using `docker run -p 3000:80 qr-comms-frontend`
