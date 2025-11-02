# Victoria Emerson - Portfolio Website

A modern, responsive portfolio website showcasing the professional background, skills, and achievements of Victoria Emerson - Chief Operating Officer, Data Analyst, and AI Specialist.

## Features

- 🎨 Modern, clean UI with gradient backgrounds and smooth animations
- 🌓 Dark mode support (automatic based on system preferences)
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Built with Next.js 16 and React 19
- 🎯 Sections include:
  - Profile with contact information
  - About section
  - Products Built showcase
  - Professional Background timeline
  - Education and certifications
  - Technical Skills grid
  - Professional Memberships

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the portfolio.

## Tech Stack

- **Framework:** Next.js 16.0.1
- **UI Library:** React 19.2.0
- **Styling:** Tailwind CSS v4
- **Typography:** Geist Font Family
- **Language:** TypeScript

## Project Structure

```
portfolio/
├── app/
│   ├── favicon.ico          # Site favicon
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main portfolio page
├── public/
│   └── Images/
│       ├── banner.png       # Header banner image
│       └── profile_picture.png  # Profile photo
└── README.md
```

## Customisation

To update the portfolio content:

1. Edit `app/page.tsx` to modify sections, add/remove content
2. Update `app/layout.tsx` to change metadata and SEO information
3. Modify `app/globals.css` to adjust global styles and colour schemes
4. Replace images in `public/Images/` with your own

## Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

You can also deploy to:
- **Netlify:** Use the Next.js build adapter
- **AWS Amplify:** Follow Next.js deployment guide
- **Self-hosted:** Use `npm run build` and `npm start`

## Contact

- **Email:** victoriaemersonuk@outlook.com
- **LinkedIn:** [linkedin.com/in/vicky-emerson](https://www.linkedin.com/in/vicky-emerson/)
- **Location:** Coalville, Leicestershire, UK

---

Built with ❤️ using Next.js and Tailwind CSS
