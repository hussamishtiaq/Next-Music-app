# 🎵 Next Music App

A landing site for an online music school, built with Next.js to practise animated, component-driven interfaces.

## 🚀 Project Status

A front-end practice project with sample content. There is no backend yet.

| Area | State |
| --- | --- |
| Home page with animated sections | ✅ Built |
| Course catalogue from local JSON | ✅ Built |
| Contact page | 🛠️ Form layout only, it does not send |
| Real course content | 🛠️ Placeholder data for now |

## 🧱 Architecture Overview

```text
Next.js App Router
   ↓
Pages: /  ·  /cources  ·  /contact
   ↓
React components with Motion and tsParticles effects
   ↓
Local JSON data (src/app/data)
```

## 🔹 Features

- Hero with spotlight effect
- Featured cards, sticky-scroll highlights and a moving testimonial strip
- Webinar hover cards
- Navigation menu with a courses dropdown

## 📁 Project Structure

```text
src/app/
├── components/    # Page sections
│   └── ui/        # Animated UI pieces
├── cources/       # Course catalogue
├── contact/       # Contact page
├── data/          # Sample JSON
└── lib/           # Helpers
```

## ⚙️ Getting Started

```bash
git clone https://github.com/hussamishtiaq/Next-Music-app.git
cd Next-Music-app
npm install
npm run dev        # http://localhost:3000
```

## 🔮 Planned Features

- Real course, webinar and testimonial content
- Working contact form
- Course detail pages
- Page title and description

## 🛠️ Tech Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS 4 · Motion · tsParticles

## 👨‍💻 Author

**Hussam Ishtiaq** · [GitHub](https://github.com/hussamishtiaq)

## ⭐ Goal

To learn animation and layout in Next.js.
