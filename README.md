# GPNULab｜广师大开源工具箱

GPNULab 官方网站 V1.0，基于 VitePress 构建，部署在 GitHub Pages。

站点地址：<https://gpnulab.github.io>

## 本地开发

需要 Node.js 20 或更高版本。

```bash
npm install
npm run docs:dev
```

开发服务器监听 `0.0.0.0`，局域网设备可通过本机 IP 访问。

## 构建与预览

```bash
npm run docs:build
npm run docs:preview
```

构建产物输出到 `docs/.vitepress/dist`。

## 目录结构

```text
docs/
├── .vitepress/
│   ├── config.mts      # 站点配置、导航与页脚
│   └── theme/          # 默认主题入口与布局样式（明/暗色随系统与开关切换）
├── public/             # Logo、图标等静态资源
├── tools/              # 四大工具箱介绍页
├── projects.md         # 开源项目目录与集中链接区
├── about.md            # 关于我们
└── index.md            # 首页
```

## 链接维护

- GitHub 仓库、问题反馈与在线工具入口统一维护在 `docs/projects.md` 的“链接与入口”一节。
- 站点级 GitHub 地址与页脚信息维护在 `docs/.vitepress/config.mts`。
- GitHub Pages 不提供无扩展名路由，配置导航与原始 HTML 中的内部链接需带 `.html`。

## 发布

推送到 `master` 分支后，GitHub Actions 会自动执行 `npm ci` 与 `npm run docs:build`，并将构建产物部署到 GitHub Pages。

首次发布需要在仓库 `Settings → Pages → Build and deployment` 中，将 `Source` 设置为 `GitHub Actions`。
