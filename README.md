# Blog Platform with CMS — Square 1 AI starter

**Part of [Square 1 AI](https://square1-tutor.vercel.app) · Full Stack Development · Project 3.**

🛠️ **Full-stack project.** This repo provides the project scaffold, function stubs, and contract tests. Read the full brief on Square 1 for guidance.

MIT licensed — fork it, build on it, put it in your portfolio.

---

# P03 — Blog Platform with CMS

A full-stack blog platform built with Next.js and Supabase, featuring content management, dynamic routing, and server-side rendering.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template and add your Supabase credentials:

   ```bash
   cp .env.example .env
   ```

3. Open `.env` and replace the placeholder values with your Supabase project URL and anon key.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
starter/
├── src/
│   ├── app/
│   │   ├── layout.js          # Root layout
│   │   ├── page.js            # Home page (post listing)
│   │   └── posts/
│   │       └── [slug]/
│   │           └── page.js    # Individual post page
│   └── lib/
│       ├── supabase.js        # Supabase client setup
│       └── posts.js           # Post data functions
├── tests/
│   └── posts.test.js          # Unit tests for post functions
├── .env.example               # Environment variable template
├── jest.config.js             # Jest configuration
└── package.json
```

## Running Tests

```bash
npm test
```
