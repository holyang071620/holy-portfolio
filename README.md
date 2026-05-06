# Holy Obina Portfolio

Modern portfolio built with Next.js App Router, React, Tailwind CSS, and a lightweight AI portfolio assistant.

## Local Setup

```bash
npm install
npm run dev
```

Open:

```txt
http://127.0.0.1:3000
```

## Environment Variables

Create `.env.local` locally:

```txt
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-5-mini
```

Never commit `.env.local`. It is ignored by Git.

## Production Build

```bash
npm run build
```

## Vercel Deployment

In Vercel, add these Environment Variables:

```txt
OPENAI_API_KEY
OPENAI_MODEL
```

Then deploy the GitHub repository. Vercel will detect Next.js automatically.
