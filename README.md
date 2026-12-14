<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1E3A8A,100:60A5FA&height=230&section=header&text=React%20Todo%20List&fontSize=70&fontColor=FFFFFF&fontAlignY=36&desc=Add%20it.%20Edit%20it.%20Done.&descSize=20&descAlignY=58&animation=fadeIn" width="100%" alt="React Todo List banner" />

<a href="https://nasrm.github.io/reactjs-todolist/"><img src="https://readme-typing-svg.demolab.com?font=Space+Mono&weight=700&size=22&duration=2600&pause=900&color=60A5FA&center=true&vCenter=true&width=640&lines=Add+%E2%9E%95+Edit+%E2%9C%8F%EF%B8%8F+Delete+%F0%9F%97%91%EF%B8%8F;Your+list+survives+a+page+refresh+%F0%9F%92%BE;React+18+%2B+Vite+%E2%9A%A1" alt="Typing intro" /></a>

<p>
  <a href="https://nasrm.github.io/reactjs-todolist/"><img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20demo-Try%20it%20now-60A5FA?style=for-the-badge&labelColor=1E3A8A" alt="Live demo" /></a>
</p>
<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Font%20Awesome-528DD7?style=flat-square&logo=fontawesome&logoColor=white" alt="Font Awesome" />
  <a href="https://github.com/nasrm/reactjs-todolist/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/nasrm/reactjs-todolist/deploy.yml?style=flat-square&logo=githubactions&logoColor=white&label=deploy" alt="Deploy status" /></a>
  <img src="https://img.shields.io/github/last-commit/nasrm/reactjs-todolist?style=flat-square&color=60A5FA" alt="Last commit" />
</p>

</div>

<a href="https://nasrm.github.io/reactjs-todolist/"><img src=".github/preview.jpg" alt="Todo list with seven tasks" width="100%" /></a>

## ✅ About

A clean, no-nonsense to-do app built with **React** and **Vite**. Type a task, hit **Add**, and it's on your list. Your todos are saved in the browser's `localStorage`, so they are still there when you come back.

## ✨ Features

| | Feature | How it works |
|:-:|---|---|
| ➕ | **Add** | Type in the input and press **Add** |
| ✏️ | **Edit** | Sends the task back to the input so you can change it and re-add it |
| 🗑️ | **Delete** | Removes a task with one click |
| 💾 | **Persistence** | Every change is written to `localStorage` and loaded on start-up |
| 🧩 | **Components** | Small, focused components: `TodoInput`, `TodoList`, `TodoCard` |

## 🛠️ Built with

<p align="left">
  <img src="https://skillicons.dev/icons?i=react,vite,js,css,githubactions" alt="React, Vite, JavaScript, CSS, GitHub Actions" />
</p>

## 🚀 Getting started

You need [Node.js](https://nodejs.org/) (LTS).

```bash
git clone https://github.com/nasrm/reactjs-todolist.git
cd reactjs-todolist
npm install
npm run dev
```

Then open **http://localhost:5173/reactjs-todolist/**.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Lint with ESLint |

## ☁️ Deployment

Every push to `main` runs [a GitHub Actions workflow](.github/workflows/deploy.yml) that builds the app with Vite and publishes it to **GitHub Pages**.

## 📁 Project structure

```text
reactjs-todolist/
├── .github/workflows/deploy.yml   # build + deploy to GitHub Pages
├── index.html
├── vite.config.js
└── src/
    ├── App.jsx                    # state + localStorage
    ├── index.css
    └── components/
        ├── TodoInput.jsx
        ├── TodoList.jsx
        └── TodoCard.jsx
```

## 👤 Author

**Mostafa Nasr**

[![GitHub](https://img.shields.io/badge/GitHub-nasrm-181717?style=for-the-badge&logo=github)](https://github.com/nasrm)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Mostafa%20Nasr-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mostafa-nasr)

<div align="center">

⭐ Star the repo if it helped you get things done!

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:60A5FA,100:1E3A8A&height=120&section=footer" width="100%" alt="" />

</div>
