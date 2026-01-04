# Carousel component in React + Storybook

Setup to serve Storybook build in Docker.

## Start (Docker)

```bash
docker compose up --build
# then visit http://localhost:8080 (Storybook)
```

To force a clean rebuild:

```bash
docker compose down
docker compose build --no-cache
docker compose up
```

## Local Development

```bash
npm install
npm run storybook   # dev server at http://localhost:6006
npm run test        # vitest
```

## Build Artifacts
- `npm run build-storybook` produces `storybook-static/` (served in Docker)
- `npm run build` produces `dist/` (not used in the Docker image by default)

## Notes
- Dockerfile builds Storybook and serves it from Nginx on port 8080.
- compose.yaml exposes 8080 -> 8080.
