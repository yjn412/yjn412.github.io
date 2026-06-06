# 杨骏楠 — 个人网站

基于 React + TypeScript + Vite + Tailwind CSS 构建的个人简历网站。

## 🌐 线上地址

| 平台 | 地址 | 国内访问 |
|------|------|:--:|
| **Netlify** | [warm-sorbet-37ef30.netlify.app](https://warm-sorbet-37ef30.netlify.app) | ✅ |
| GitHub Pages | [yjn412.github.io](https://yjn412.github.io) | ❌ |
| Vercel | [vibecoding-six-blue.vercel.app](https://vibecoding-six-blue.vercel.app) | ❌ |

> 💡 在 Netlify 后台可修改站点名称为更友好的子域名（如 `yangjunnan.netlify.app`）

## 🚀 日常更新步骤

修改代码后，在终端中运行：

```bash
# 一步部署到 Netlify（国内能访问）
npm run build && npx netlify-cli deploy --prod --dir=dist

# GitHub Pages（自动部署，需要 push）
git add -A && git commit -m "更新内容" && git push
```

## 🛠 技术栈

- **框架**: React 18 + TypeScript
- **构建**: Vite
- **样式**: Tailwind CSS v4
- **图标**: Lucide React
- **动画**: Intersection Observer 滚动渐入

## 📁 项目结构

```
src/
├── data/resume.ts          ← 修改这里更新简历内容
├── components/
│   ├── Navbar.tsx          ← 顶部导航
│   ├── Hero.tsx            ← 首屏
│   ├── About.tsx           ← 关于我
│   ├── Experience.tsx      ← 工作经历
│   ├── Skills.tsx          ← 技能
│   ├── Education.tsx       ← 教育背景
│   ├── Contact.tsx         ← 联系方式
│   └── Footer.tsx          ← 页脚
└── hooks/
    └── useScrollReveal.ts  ← 滚动动画
```

## 🔧 本地开发

```bash
npm install        # 安装依赖
npm run dev        # 启动开发服务器 (http://localhost:5173)
```
