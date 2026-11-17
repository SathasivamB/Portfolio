# Sathasivam B - Developer Portfolio

A responsive, high-performance personal portfolio website built with **React**, **React Router**, and **EmailJS**, deployed on **Firebase Hosting**.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://satha-portfolio.web.app/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting-orange)](https://firebase.google.com/)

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
- **Hosting & Deployment:** Firebase Hosting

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

## 🌐 Deployment (Firebase)

The project is preconfigured for Firebase Hosting:
```bash
# Login to Firebase
npx firebase login

# Deploy to Firebase Hosting
npx firebase deploy --only hosting
```

---

## 📬 Contact & Socials

- **Developer:** Sathasivam B
- **LinkedIn:** [linkedin.com/in/sathasivamb](https://www.linkedin.com/in/sathasivamb/)
- **GitHub:** [github.com/SathasivamB](https://github.com/SathasivamB)
- **Live Portfolio:** [satha-portfolio.web.app](https://satha-portfolio.web.app/)
