# Ali Wajdan’s portfolio

A Next.js App Router portfolio with responsive layouts, native CSS motion, a project gallery, and a contact form.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Add the Web3Forms access key to `.env.local` using the variable in `.env.example`, then restart the dev server.

```sh
npm run lint
npm run typecheck
npm run build
```

## Contact form setup

1. Create a Web3Forms access key for `aliwajdan@gmail.com` and retrieve it from that inbox. The key determines where Web3Forms delivers inquiries. [Web3Forms setup](https://docs.web3forms.com/getting-started/installation)
2. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env.local` for local use. Web3Forms uses a public access key that Next.js includes in the browser bundle. [Web3Forms access keys](https://docs.web3forms.com/getting-started/faq)
3. In Vercel, open the portfolio project and go to **Settings → Environment Variables**. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to **Production**, then deploy so Next.js includes the key in the build. [Vercel environment variables](https://vercel.com/docs/environment-variables)
4. Submit a test inquiry, check Gmail, and use **Reply** to confirm that the visitor’s address is selected.

## Project screenshots

Project information lives in `src/app/lib/projects.mjs`. Run `npm run capture` to refresh the featured images in `public/projects` using the installed Chrome browser. Pass project slugs to refresh individual entries.

```sh
npm run capture -- zellm tudae
```
