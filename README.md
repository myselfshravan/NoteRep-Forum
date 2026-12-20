# NoteRep Forum

**The campus forum for MSRIT: Reddit-style communities, posts, comments and votes, built for college students and live on the web.**

[![CI](https://github.com/myselfshravan/NoteRep-Forum/actions/workflows/ci.yml/badge.svg)](https://github.com/myselfshravan/NoteRep-Forum/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-13-black)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore%20%7C%20Storage-orange)

**Live: [noterep-forum.vercel.app](https://noterep-forum.vercel.app)**

![NoteRep Forum home page](./public/home-page.png)

## What it does

NoteRep Forum is the community side of NoteRep: a place where students start communities, post
questions and notes, and vote the best answers to the top.

- **Communities.** Anyone can create one. Admins set an icon, a background image and the rules.
- **Text and media posts** with image uploads to Firebase Storage, plus shareable post links.
- **Comment threads** on every post and **up/down votes** that update the UI optimistically.
- **Personal home feed.** Signed-in users see posts from communities they joined; visitors get
  the top-voted posts across the whole forum.
- **Email/password and Google sign-in**, dark/light mode, and a layout that works on phone,
  tablet and desktop. It adds to your phone's home screen like an app.
- **Server-side rendered** community pages and **Vercel Analytics**.

## How it works

```mermaid
flowchart LR
    B[Browser<br/>Next.js pages + Mantine UI] -->|SSR| N[Next.js server<br/>Vercel]
    B <-->|Redux Toolkit store| R[(posts · communities<br/>auth & form state)]
    B -->|sign in| A[Firebase Auth<br/>email + Google]
    A -->|onCreate trigger| F[Cloud Function<br/>createUserDocument]
    B <-->|posts, comments, votes| D[(Cloud Firestore)]
    F --> D
    B -->|images| S[(Firebase Storage)]
    N -->|community markup| D
```

Each user document stores small "snippets" (joined communities, post votes), so feeds and vote
state load without scanning whole collections. Redux slices hold the client view of posts, votes
and communities. A Firebase Cloud Function creates the user document on first sign-in.

## Quickstart

```bash
git clone https://github.com/myselfshravan/NoteRep-Forum.git
cd NoteRep-Forum
yarn install --ignore-engines
```

Create a Firebase project with **Authentication** (Email/Password + Google), **Firestore** and
**Storage** enabled. Register a web app, then put its config in `.env.local`:

```
NEXT_PUBLIC_API_KEY=
NEXT_PUBLIC_AUTH_DOMAIN=
NEXT_PUBLIC_PROJECT_ID=
NEXT_PUBLIC_STORAGE_BUCKET=
NEXT_PUBLIC_MESSAGING_SENDER_ID=
NEXT_PUBLIC_APP_ID=
NEXT_PUBLIC_MEASUREMENT_ID=
```

```bash
yarn dev          # http://localhost:3000
```

Optional: deploy the user-document trigger with `firebase deploy --only functions`.

## Development

```bash
yarn test         # prettier --check, next lint, tsc --noEmit, jest
yarn build        # production build
```

CI runs both on every push and pull request.

## Tech stack

Next.js 13 · React 18 · TypeScript · Redux Toolkit · Mantine 5 · Firebase (Auth, Firestore,
Storage, Cloud Functions) · react-firebase-hooks · Jest + Testing Library · Vercel + Vercel Analytics.

## Credits

NoteRep Forum is built on [Freddit](https://github.com/Casssb/forum-app) by Casssb, which started
from Vitaly Rtischev's [Mantine Next.js template](https://github.com/mantinedev/mantine-next-template)
(MIT, see [LICENCE](LICENCE)). The NoteRep branding, about page, analytics, PWA setup, comments,
share links and navigation changes are this repo's own work.
