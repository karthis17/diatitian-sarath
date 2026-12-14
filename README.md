This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to dietitiansarath.com

Run deployment commands in PowerShell on your computer, from the project directory. If you are logged into the server, type `exit` first. The deploy script uses the local `tar`, `scp`, and `ssh` commands.

The local `.env.deploy` contains the SSH host, port, username and the destination `~/domains/dietitiansarath.com/public_html`. On a fresh checkout, run `Copy-Item .env.deploy.example .env.deploy` to create it.

```powershell
npm run deploy
```

Enter your hosting SSH password when prompted. Upload and publication use separate connections, so you may see two prompts. For key-based login, set `SSH_KEY_PATH` in `.env.deploy`.

Deployment builds the static site, packages the contents of `out/` including `.htaccess`, and copies them into the existing web root. Files present only on the server, including older exported routes, stay in place. To retry the same build after a connection failure, run `npm run deploy -- --skip-build`.
