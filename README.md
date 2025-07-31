# Dragon News

A responsive news portal built with React, Vite, Tailwind CSS, DaisyUI, Moment.js, React Fast Marquee, and Firebase Authentication.

## Features
- Breaking news marquee ticker and live formatted date header
- Category navigation sidebar (`categories.json`) and 3-column news feed (`news.json`)
- Protected article detail view (`/News/:id`) gated behind Firebase Auth (`PrivateRoute`)
- Login and registration pages with redirect preservation

## Tech Stack
- React 18, Vite, React Router v6, Firebase Auth v10
- Tailwind CSS, DaisyUI, Moment.js, React Fast Marquee, React Icons

## Environment Variables
Configure `VITE_APIKEY`, `VITE_AUTHDOMAIN`, `VITE_PROJECTID`, `VITE_STORAGEBUCKET`, `VITE_MESSAGINGSENDERID`, and `VITE_APPID` in `.env.local`.

## Run Locally
```bash
npm install
npm run dev
```
