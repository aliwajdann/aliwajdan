# Ali Wajdan’s portfolio

A Next.js App Router portfolio with responsive layouts, native CSS motion, a project gallery, and a contact form.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The contact endpoint uses the server-only `MAIL_USER` and `MAIL_PASS` settings for its Gmail transport.

```sh
npm run lint
npm run typecheck
npm run build
```

## Project screenshots

Project information lives in `src/app/lib/projects.mjs`. Run `npm run capture` to refresh the featured images in `public/projects` using the installed Chrome browser. Pass project slugs to refresh individual entries.

```sh
npm run capture -- zellm tudae
```
