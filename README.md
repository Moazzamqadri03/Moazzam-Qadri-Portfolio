# ✦ My Portfolio — Setup Guide

A dark, interactive, professional portfolio built with **React + Vite**.

---

## 🗂️ Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf          ← PUT YOUR RESUME HERE
├── src/
│   ├── assets/
│   │   └── photo.jpg       ← PUT YOUR PHOTO HERE
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── About.jsx / .module.css
│   │   ├── Skills.jsx / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## ✏️ Personalization Checklist

Search for `✏️ REPLACE` in each file to find every spot to customize:

| File | What to change |
|------|---------------|
| `Navbar.jsx` | Your name in the logo |
| `Hero.jsx` | Name, typing strings, social URLs, email |
| `About.jsx` | Bio text, stats, highlights, photo |
| `Skills.jsx` | Your actual tech stack |
| `Projects.jsx` | Project names, descriptions, GitHub/live links |
| `Contact.jsx` | Your email, GitHub, LinkedIn URLs |
| `Footer.jsx` | Your name, tagline |

### Adding Your Photo
1. Put your photo at `src/assets/photo.jpg`
2. In `About.jsx`, find the comment about the photo and follow the instructions

### Adding Your Resume
1. Put `resume.pdf` in the `public/` folder

---

## 🚀 Local Development

```bash
# Step 1: Open the portfolio folder in VS Code
# File → Open Folder → select the `portfolio` folder

# Step 2: Open integrated terminal (Ctrl + ` )

# Step 3: Install dependencies
npm install

# Step 4: Start dev server
npm run dev

# Step 5: Open browser at http://localhost:5173
```

---

## 🌐 Deploy to Vercel (Free & Recommended)

### Option A — Via CLI
```bash
# Install Vercel CLI globally
npm install -g vercel

# In the portfolio folder, run:
vercel

# Follow prompts:
# - Set up and deploy? → Y
# - Which scope? → your account
# - Link to existing project? → N
# - Project name → my-portfolio (or whatever you like)
# - In which directory is your code? → ./
# - Override settings? → N

<<<<<<< HEAD
# Your site will be live at:https://my-portfolio-xyz.vercel.app
=======
# Your site will be live at: https://moazzam-hussain.vercel.app
>>>>>>> 94fdff7 ( Updated)
```

### Option B — Via GitHub (Easiest)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
<<<<<<< HEAD
git remote add origin (https://github.com/yourusername/my-portfolio.git)
=======
git remote add origin https://github.com/Moazzamqadi03/my-portfolio.git
>>>>>>> 94fdff7 ( Updated)
git push -u origin main

# 2. Go to vercel.com → New Project → Import from GitHub
# 3. Select your repo → Deploy
# Done! Auto-deploys on every git push.
```

---

## 📦 Build for Production

```bash
npm run build
# Output goes to /dist folder
```

---

## 🔧 Customization Tips

- **Colors**: Edit CSS variables in `src/index.css` under `:root`
- **Fonts**: Change the Google Fonts import in `index.html`
- **Add more projects**: Copy a project object in `Projects.jsx`
- **Typing strings**: Edit the `TYPING_STRINGS` array in `Hero.jsx`

---

Built with React, Vite, and CSS Modules. No external UI library needed.
