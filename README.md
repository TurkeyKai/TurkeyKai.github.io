# Kai Teng — Quantitative Finance & Actuarial Science Portfolio (`TurkeyKai.github.io`)

[![Live Site](https://img.shields.io/badge/Live%20Website-turkeykai.github.io-c2410c?style=for-the-badge)](https://turkeykai.github.io)
[![Languages](https://img.shields.io/badge/Trilingual-EN%20%7C%20中文%20%7C%20FR-7c2d12?style=for-the-badge)](https://turkeykai.github.io)
[![Projects](https://img.shields.io/badge/Open--Source%20Repos-51-15803d?style=for-the-badge)](https://turkeykai.github.io/projects.html)

> **Warm Editorial Trilingual Portfolio & Interactive Actuarial Hub (English + 中文详解)**  
> The personal portfolio website of **Kai Teng (滕凯)** — Honours B.Sc. Specialist in Actuarial Science & Minor in Statistics and Mathematics at the **University of Toronto**, **SOA Affiliate Member (Exam FM & P)**, and former Summer Research Intern at **Zheshang Futures (浙商期货)**.  
> 滕凯（多伦多大学精算学专修 / 统计与数学辅修）的个人暖色调三语作品集网站（默认英语，支持中/英/法一键切换），集中展示全部 **51 个开源量化金融、精算风险、本地 LM Studio AI 与 UofT 课程辅助项目**，并内置 6 合 1 精算学习工具箱。

---

## Site Architecture & Pages | 网站页面与结构

| File | Route | Description |
| :--- | :--- | :--- |
| `index.html` | Home | Warm editorial hero, academic profile, Zheshang Futures experience, and featured repositories |
| `projects.html` | Projects Hub | Filterable showcase of all **51 open-source repositories** across 5 categories (`Automation & AI`, `Quant & Desk`, `Actuarial & Derivatives`, `UofT Study Helpers`, `Data Science`) |
| `tools.html` | Daily Toolkit | Embedded 6-in-1 UofT 4.0 GPA + CR/NCR calculator, BA II Plus TVM solver, SOA countdown, Pomodoro timer & deadline tracker |
| `resume.html` | Resume / CV | Full trilingual academic & industry CV with downloadable PDF (`assets/documents/resume.pdf`) |
| `contact.html` | Contact | Direct email, GitHub, and academic contact channels |
| `js/language.js` | i18n Engine | Zero-dependency trilingual switcher (`English` default, `中文`, `Français`) reading `data-en`, `data-cn`, and `data-fr` attributes |
| `css/style.css` | Design System | Warm cream/apricot/terracotta palette (`#fdfaf5 → #fff4e6 → #fae8d0`, accents `#7c2d12` & `#c2410c`) |

---

## Step-by-Step Local Preview & Customization | 本地预览与自定义步骤

1. **Step 1 — Clone the Repository (克隆仓库)**:
   ```bash
   git clone https://github.com/TurkeyKai/TurkeyKai.github.io.git
   cd TurkeyKai.github.io
   ```
2. **Step 2 — Launch a Local Static Server (启动本地预览服务器)**:
   ```bash
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000` in Safari or Chrome.
3. **Step 3 — Test the Trilingual Switcher (测试中/英/法三语切换)**:
   Click `English`, `中文`, or `Français` in the top-right navbar — your choice persists in `localStorage` across every page (`English` is default on first visit).
4. **Step 4 — Add a New Project Card (如何新增项目展示卡片)**:
   Add a `<div class="project-card" data-category="quant|actuarial|automation|uoft">` block inside `projects.html` with `data-en`, `data-cn`, and `data-fr` attributes, then push to `main` — **GitHub Pages** deploys automatically within 1–2 minutes.
