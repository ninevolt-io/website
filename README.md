# Nine Volt website

The public site uses the Next.js App Router, TypeScript, and Tailwind CSS.
Next.js prerenders the homepage at build time. The site currently needs no
environment variables or external services to render.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Edit the homepage in
`src/app/page.tsx` and its sections in `src/components/`. Page metadata lives
in `src/app/layout.tsx` and global styles in `src/app/globals.css`.

## Homepage review

The single-page site uses in-page navigation.
The approved logo comes from `docs/identity/kit`. Manrope is served locally from
`src/assets/fonts` with its license. The editorial palette stays light in both
system color schemes.

### Contact setup

The form sends through Resend from `website@notify.ninevolt.io` to
`hello@ninevolt.io`. Replies go to the visitor. Keep the sending domain
`notify.ninevolt.io` verified in Resend. Set a sending-only `RESEND_API_KEY`
in the ignored `.env.local` and Vercel Production. To test direct submission
on a trusted preview branch, configure the key for that branch in Preview.
Preview submissions send real emails. Restart local development
or redeploy after changes. Never prefix this secret with `NEXT_PUBLIC_`.

Without the key at build time the form opens a prefilled email draft.
The email link remains available if submission fails. The server validates
fields, checks a hidden spam field and limits attempts per ten minutes
(5 per client and 30 total per server instance). Cold starts reset these
limits. The app does not persist inquiries. Confirm inbox delivery and the
reply address separately from Resend acceptance.

## Checks

- `pnpm validate` checks formatting, runs ESLint, TypeScript and mocked contact tests (also available via `pnpm test`), then builds for production.
- `pnpm format` rewrites formatting. Use `pnpm format:check` to check without writing.
- `pnpm audit` checks the lockfile against the npm advisory database and needs network access.
- `pnpm start` serves the latest production build locally after `pnpm build` or `pnpm validate`.

## Deployment

Vercel has deployed the site from this GitHub repository. Hosting settings are
managed outside the repository. Check the Vercel project for the production
branch, Node.js version, and any build overrides before changing deployments.

The app builds from the repository root using `pnpm build` with the default
Next.js output. Commit `pnpm-lock.yaml` alongside dependency changes.
