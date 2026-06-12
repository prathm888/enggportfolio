# Prathamesh Ingale — Portfolio

A personal portfolio website built with **React + Vite + TypeScript + Tailwind CSS**.

🌐 **Live Demo:** [prathm888.github.io/portfolio](https://prathm888.github.io/portfolio/)

---

## ✨ Features

- 🎬 Cinematic fullscreen video hero with fractal noise overlay
- 🌗 Auto light/dark theme (follows device preference, manual toggle available)
- 🔤 Prisma-inspired typography (Almarai + Instrument Serif)
- 📊 Animated skill progress bars (trigger on scroll)
- 🃏 Auto-sliding project cards (pause on hover, play/pause control)
- 💼 Highlighted professional skills with glow cards
- 🎨 Colour-coded software badges by category
- 📱 Fully responsive across all screen sizes
- 📬 Contact form with email fallback

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🛠 Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | React 18 + Vite 8                   |
| Language    | TypeScript                          |
| Styling     | Tailwind CSS 3                      |
| Animations  | Framer Motion                       |
| Icons       | Lucide React                        |
| Fonts       | Almarai · Instrument Serif · Inter  |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx          # Cinematic video hero section
│   ├── Navbar.tsx        # Sticky glass pill navbar
│   ├── About.tsx         # Blog-style intro + education
│   ├── Skills.tsx        # Skill bars + highlighted sections
│   ├── Projects.tsx      # Auto-sliding glass project cards
│   ├── Activities.tsx    # Extracurricular & achievements
│   ├── Contact.tsx       # Contact form + info cards
│   ├── WordsPullUp.tsx   # Framer pull-up text animation
│   └── WordsPullUpMultiStyle.tsx
├── context/
│   └── ThemeContext.tsx  # Auto device theme detection
├── App.tsx
├── main.tsx
└── index.css             # Design tokens + utilities
```

---

## 📄 License

© 2025 **Prathamesh Ingale**. All rights reserved.

This project and its source code are the intellectual property of Prathamesh Ingale.
Unauthorised copying, modification, or distribution is prohibited.
