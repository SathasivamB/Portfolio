# Sathasivam B - Developer Portfolio

A responsive, high-performance personal portfolio website built with **React**, **React Router**, and **EmailJS**, deployed on **Vercel**.

[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://vercel.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-red)](https://reactrouter.com/)

---

## 🌟 Features

- **Single Page Application (SPA):** Instant navigation between sections without full-page reloads using React Router v7.
- **Project Showcase:** In-depth breakdowns of full-stack projects featuring architecture, technical challenges, and key learnings.
- **Interactive Certificates Explorer:** Filterable credentials view categorized into Web Development, Database, and Events & Research, complete with verification links.
- **Skills Matrix:** Categorized technical competencies spanning Frontend, Backend, Database, and Developer Tools.
- **Contact Form:** Integrated with EmailJS for direct inquiries and feedback with toast notifications.
- **Responsive Layout:** Fluid layout with a slide-out drawer on mobile and persistent sidebar navigation on desktop.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), HTML5, CSS3
- **Routing:** React Router DOM (v7)
- **Notifications:** React Toastify
- **Email Service:** EmailJS
- **Hosting & Deployment:** Vercel

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- npm

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/SathasivamB/Portfolio.git

# Navigate to project directory
cd portfolio

# Install dependencies
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env` and fill in your EmailJS credentials:
```bash
cp .env.example .env
```
Configuration variables:
```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

> **Note for Vercel Deployment:** Add these environment variables under your project's **Settings > Environment Variables** on Vercel.

### 4. Running Locally
```bash
npm start
```
Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### 5. Production Build
```bash
npm run build
```
Creates an optimized production bundle inside the `build` folder.

---

## 🌐 Deployment to Vercel

### Option 1: Automatic Deployment via Git (Recommended)
1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import your `Portfolio` repository.
4. Set the **Framework Preset** to `Create React App` (Build command: `npm run build`, Output directory: `build`).
5. Add your Environment Variables in the Vercel dashboard.
6. Click **Deploy**. Vercel will automatically redeploy whenever you push commits!

### Option 2: Deploy via Vercel CLI
```bash
# Install or run Vercel CLI
npx vercel

# Deploy to production
npx vercel --prod
```

> **SPA Routing on Vercel:** The included `vercel.json` ensures all route paths (e.g. `/projects`, `/certificates`) correctly resolve to `/index.html` without 404 errors on refresh.

---

## 📬 Contact & Socials

- **Developer:** Sathasivam B
- **LinkedIn:** [linkedin.com/in/sathasivamb](https://www.linkedin.com/in/sathasivamb/)
- **GitHub:** [github.com/SathasivamB](https://github.com/SathasivamB)
