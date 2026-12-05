# Yagna Vyas: Portfolio (React + Vite)

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Deploy on Vercel
Push this folder to GitHub, import the repo in Vercel. Framework preset: **Vite**. No settings needed.

## Fill in your links (one place)
Open `src/data.js` and edit the top:

- `LINKS`: linkedin, github, leetcode, certs, moreProjects
- each project's `live` and `repo`

Empty links show a "Link coming soon" toast. Filled links open in a new tab.

## Structure
```
src/
  App.jsx          app state: modals, toast, badges, keyboard shortcuts
  data.js          all content (skills, projects, case studies, chat answers, badges)
  ui.jsx           small helpers: Rv (scroll reveal), Ext (link), Ov (overlay), Nx (next-up link)
  index.css        all styles (light and dark theme)
  components/
    Nav, Hero (pixel-name canvas), Manifesto, About, PathPicker, Skills, Projects,
    SystemDesign, Journey, Contact, Ring (streak), Shelf (badges),
    Palette (Ctrl+K), Game, Chat, Terminal
```

## Shortcuts
`Ctrl/Cmd + K` quick menu, `` ` `` terminal, `Esc` closes any window.
