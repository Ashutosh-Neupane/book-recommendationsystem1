# BookDB

A book discovery site in Next.js, with sample data stored in the repository.

## Features

- Browse by author and genre, with a page per book
- Search
- Demo sign-up, login and dashboard. Accounts live in the browser (`localStorage`), so this is not real authentication

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3, shadcn/ui

## Run it locally

You need Node.js 24 (see `.nvmrc`).

```bash
git clone https://github.com/Ashutosh-Neupane/book-recommendationsystem1.git
cd book-recommendationsystem1
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |

## Structure

```
app/      Routes: books, authors, genres, search, dashboard, login
lib/      Sample books, authors, genres and the demo login
```
