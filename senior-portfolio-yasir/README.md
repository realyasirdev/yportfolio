# Senior Full Stack Developer Portfolio - Yasir Ali

A modern, responsive, and highly animated portfolio built for a Senior Full Stack Developer. It features a dark-themed glassmorphism UI, a comprehensive projects section, interactive timeline, and a functional backend example for contact forms.

## 🚀 Tech Stack

### Frontend
- **Framework:** React 19 + TypeScript (Vite)
- **Styling:** Tailwind CSS v4 + Framer Motion
- **Icons:** Lucide React
- **Components:** Custom Glassmorphism UI + shadcn/ui

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ORM:** Mongoose

## 📁 Project Structure

\`\`\`bash
├── src/
│   ├── components/
│   │   ├── sections/    # Modular UI sections (Hero, About, Projects, etc.)
│   │   ├── Header.tsx   # Fixed navigation with responsive menu
│   │   └── Footer.tsx   # Social links and copyright
│   ├── pages/
│   │   └── Home.tsx     # Main assembly page
│   ├── assets/          # Generated images & visual assets
│   ├── contexts/        # Theme management (Dark/Light mode)
│   └── index.css        # Global CSS + Tailwind config + Theme Variables
├── backend/
│   └── server.js        # Example Express.js + MongoDB API
└── package.json
\`\`\`

## 🛠️ Local Development

### 1. Start the Frontend
Make sure you are in the project root directory.
\`\`\`bash
pnpm install
pnpm run dev
\`\`\`

### 2. Start the Backend (Optional)
In a separate terminal, navigate to the \`backend\` folder.
\`\`\`bash
cd backend
npm init -y
npm install express mongoose cors
node server.js
\`\`\`
*Note: Make sure you have a local MongoDB instance running, or configure a MongoDB Atlas URI in \`server.js\`.*

## 🚢 Deployment Guide

### Deploying the Frontend (Vercel)
Vercel is highly recommended for Vite/React applications.

1. Push your code to a GitHub repository.
2. Log in to [Vercel](https://vercel.com).
3. Click **Add New** > **Project** and select your repository.
4. Framework Preset will auto-detect **Vite**.
5. Build Command: \`pnpm run build\`
6. Output Directory: \`dist\`
7. Click **Deploy**.

### Deploying the Backend (Render)
Render is an excellent free-tier choice for Node.js backends.

1. Push your backend code (or monorepo) to GitHub.
2. Log in to [Render](https://render.com).
3. Click **New** > **Web Service** and connect your repository.
4. Set the Root Directory to \`backend\` (if it's a monorepo).
5. Build Command: \`npm install\`
6. Start Command: \`node server.js\`
7. Add an Environment Variable: \`MONGODB_URI\` with your MongoDB Atlas connection string.
8. Click **Create Web Service**.

### Connecting Frontend to Backend in Production
Once your backend is deployed on Render, update the fetch URL in \`src/components/sections/Contact.tsx\`:
\`\`\`typescript
const res = await fetch('https://your-render-url.onrender.com/api/contact', { ... })
\`\`\`

## ✨ Features
- **Dark/Light Mode Toggle:** Built-in theme switcher in the header.
- **Smooth Scrolling:** Hash-based navigation smoothly scrolls to sections.
- **Glassmorphism UI:** Sophisticated translucent panels with deep shadow layering.
- **Framer Motion:** Entrance animations, hover states, and staggered reveals.
- **Responsive Design:** Mobile-first approach ensuring a flawless experience on all devices.

## 📄 License
MIT License - Feel free to use this template for your own portfolio.
