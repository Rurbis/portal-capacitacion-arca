# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + React Router, with Motion (motion.dev) for animation and plain CSS (custom properties, no UI kit). Static build hosted on Cloudflare Workers static assets (Cloudflare's recommended path over Pages for new projects; `npm run deploy`); the two videos are served as MP4 from Cloudflare R2. Chosen by the user from a recommendation.

## Users

An Arca Continental plant (Human Resources): candidates during the job interview and new hires during onboarding, plus the recruiting staff who show it to them. They open the site on an office PC, on their phone, or on a TV in an interview or training room to see what two warehouse positions really involve, shown by an experienced colleague. Spanish-speaking.

## Product Purpose

A realistic job preview and onboarding guide built as a university internship project with Human Resources. It hosts two videos ("Video 1" and "Video 2", one per position) and a home page that explains what the project is, what it is for (behavioral modeling: observe and imitate an experienced colleague) and who made it. Success: a first-time visitor understands in seconds what this is and gets to the videos in one step. Watching the videos is the primary job; the explanation is supporting.

## Operating Context

- Accessed by link; public but not indexed (no login).
- Viewed on desktop PCs, phones and large TVs, so layout must scale from 360px to 4K-class screens.
- Videos have narration; subtitles are generated (Whisper) and reviewed by the user.
- Content will be maintained by non-developers after the internship: all copy lives in one content file.
- Also published as a portfolio repository on the author's GitHub.

## Capabilities and Constraints

- Three sections, always reachable from a persistent left sidebar: Inicio (default), Video 1, Video 2. On small screens the sidebar collapses into a menu.
- Opening loader shown once per visit (session), short, skipped for reduced-motion.
- Each video page, in order: title, in-page video player with captions, caption/description below. More points per video page will be added later by the user (undecided).
- Footer with contact, school and company info on every page (content pending from the user).
- No backend, no auth, no analytics decided.

## Brand Commitments

- Coca-Cola colors: red and white, black where needed.
- Both the Coca-Cola and Arca Continental logos appear.
- Loader: red gradient background with a Coca-Cola bottle silhouette filling up with bubbles.
- Sidebar: red with gradient.
- Motion is wanted across the site, noticeable but never annoying: tab transitions, reveal on scroll, bubbles/fizz on the red surfaces, hover responses.
- Must not feel like: a Coca-Cola advertisement, a generic template, something childish, or something dull and corporate.

## Evidence on Hand

- No real copy yet: home text, team members, footer info and extra video-page points are placeholders until the user supplies them. Placeholders must be clearly temporary and must not invent facts about Arca Continental or the people involved.
- Two narrated process-training videos exist (under 500 MB combined) but are not yet in the project.
- Logos still to be sourced.

## Product Principles

1. The videos are the point: every screen is at most one step from playing one.
2. Brand-true, not promotional: Coca-Cola's identity, used as a workplace tool rather than a campaign.
3. Readable everywhere: a desk, a phone and a training-room TV all get a first-class layout.
4. Editable by non-developers: content changes never require touching components.

## Accessibility & Inclusion

- Captions on every video.
- Honor prefers-reduced-motion for the loader, bubbles and reveals.
- Text on red must keep WCAG AA contrast; TV viewing needs larger type at distance.
