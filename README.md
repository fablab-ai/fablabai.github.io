# GPNU Lab 知识库

基于 VitePress 构建的团队知识库，部署在 GitHub Pages。

站点地址：<https://gpnulab.github.io>

## 本地开发

需要 Node.js 20 或更高版本。

```bash
npm install
npm run docs:dev
```

默认开发地址为 `http://localhost:5173`，开发服务器监听 `0.0.0.0`，局域网设备可通过本机 IP 访问。

## 构建与预览

```bash
npm run docs:build
npm run docs:preview
```

构建产物输出到 `docs/.vitepress/dist`，预览地址默认为 `http://localhost:4173`。

## 目录结构

```text
docs/
├── .vitepress/
│   ├── config.mts      # 站点配置、导航与侧边栏
│   └── theme/          # 自定义主题与样式
├── public/             # 静态资源
├── guide/              # 使用指南
├── knowledge/          # 知识内容
├── about.md
└── index.md
```

## 发布

推送到 `master` 分支后，GitHub Actions 会自动执行 `npm ci` 与 `npm run docs:build`，并将构建产物部署到 GitHub Pages。

首次发布需要在仓库 `Settings → Pages → Build and deployment` 中，将 `Source` 设置为 `GitHub Actions`。
