# Vedant Dalavi — Portfolio

Personal portfolio website built with **Next.js (App Router)**, **Tailwind CSS v4**, **GSAP**, **Lenis**, **Three.js**, **PDF.js**, and a built-in **Nodemailer** contact API route.

## Features

- **Interactive 3D Voxel Hero**: Orthographic Three.js voxel character in a pixel-art alpine valley — walks end-to-end across the window width and tracks your cursor.
- **About & Resume PDF.js Viewer**: Bio, live status, and a custom theme-matched PDF.js canvas viewer (`preview resume` + `download resume`).
- **Experience & Internship Documents**: BornGenius internship details with interactive PDF.js viewers for the **Certificate of Internship** and **Letter of Recommendation**.
- **Unified 6-Project Pixel Laptop Grid**: 3-column laptop showcase with custom in-screen previews, detail modals, GitHub links, and live/YouTube demos.
- **Skills & Certifications**: Categorized stack cards and balanced 3-column Harvard CS50x / CS50P / CS50 AI certification cards.
- **Contact Backend (`/api/send-message`)**: Sends contact form submissions and automatic sender confirmations via Gmail SMTP.

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4 (`Jersey 15`, `Instrument Sans`, `JetBrains Mono`)
- **Motion & 3D**: GSAP + ScrollTrigger, Lenis, Three.js
- **PDF Viewer**: `pdfjs-dist` (local worker in `public/pdf.worker.min.mjs`)
- **Email API**: Nodemailer (`POST /api/send-message`)
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   ├── images/                     # Pixel valley backdrops, project & cert images
│   ├── Int Certificate - Vedant.pdf
│   ├── LOR - Vedant.pdf
│   ├── Vedant_Resume.pdf
│   └── pdf.worker.min.mjs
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
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PdfModal.tsx
│   │   ├── PortfolioClient.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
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

## Deploy on Vercel

The frontend (`/`) prerenders as static HTML (`○ Static`) while `/api/send-message` runs automatically as a Vercel Node.js serverless function (`ƒ Dynamic`).

1. Push this repository to GitHub.
2. Import the project in **Vercel** (Framework Preset: **Next.js** — configured in `vercel.json`).
3. Add these Environment Variables in **Vercel → Project Settings → Environment Variables**:
   - `EMAIL_USERNAME`
   - `EMAIL_PASSWORD`
   - `RECIPIENT_EMAIL`
4. Click **Deploy**.

## License

MIT — see [LICENSE](LICENSE).
