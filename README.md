# Vedant Dalavi — Portfolio

Personal portfolio website built with **Next.js (App Router)**, **Tailwind CSS v4**, **GSAP**, **Lenis**, **Three.js**, and a built-in **Nodemailer** contact API route.

## Features

- **Interactive 3D Voxel Hero**: Procedural Three.js voxel character standing in a pixel-art alpine valley — click the meadow to walk or click the avatar to cycle messages.
- **Credentials & Certifications**: Education and Harvard CS50x / CS50P / CS50 AI cards with certificate preview modal and verification links.
- **Featured Builds & Selected Work**: Pixel browser-window cards and laptop-framed project previews with stack details and repository links.
- **About & Resume Viewer**: Bio, live status, tech stack pills, downloadable PDF resume, and in-page resume preview modal.
- **Contact Backend (`/api/send-message`)**: Sends contact form submissions and automatic sender confirmations via Gmail SMTP.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 (`Jersey 15`, `Instrument Sans`, `JetBrains Mono`)
- **Motion & 3D**: GSAP + ScrollTrigger, Lenis, Three.js
- **Email API**: Nodemailer (`POST /api/send-message`)
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   ├── images/                   # Pixel valley backdrops, avatar, project & cert assets
│   └── vedant_dalavi_resume.pdf  # Downloadable resume PDF
├── src/
│   ├── app/
│   │   ├── api/send-message/route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── ContactFooter.tsx
│   │   ├── CredentialsSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioClient.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── VoxelHeroCharacter.tsx
│   └── data/
│       └── portfolio.ts
├── .env.example
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── vercel.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in `.env` (see `.env.example`):
   ```env
   EMAIL_USERNAME=your_gmail@gmail.com
   EMAIL_PASSWORD=your_gmail_app_password
   RECIPIENT_EMAIL=your_recipient@gmail.com
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm run start
   ```

## License

MIT — see [LICENSE](LICENSE).
