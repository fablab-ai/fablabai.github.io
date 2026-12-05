# 知识库介绍

GPNU Lab 知识库用于沉淀团队在教学、科研与工程实践中的可复用内容。站点使用 VitePress 构建，内容以 Markdown 维护，推送到 GitHub 后由 Actions 自动构建并发布。

## 内容组织

| 目录 | 内容 |
| --- | --- |
| `/knowledge/` | 技术知识：大模型基础、提示词、RAG、Agent、工具 |
| `/guide/` | 站点使用说明与写作规范 |
| `/about` | 关于本站与技术栈 |

## 本地开发

环境要求：Node.js 20 或更高版本。

```bash
npm install          # 安装依赖
npm run docs:dev     # 启动开发服务器，默认端口 5173
npm run docs:build   # 构建静态站点到 docs/.vitepress/dist
npm run docs:preview # 预览构建产物，默认端口 4173
```

开发服务器会监听 `0.0.0.0`，同一局域网内的设备可以通过本机 IP 访问，便于投屏演示。

## 发布流程

1. 修改或新增 `docs/` 下的 Markdown 文件。
2. 本地执行 `npm run docs:build` 确认构建通过。
3. 提交并推送到 `master` 分支。
4. GitHub Actions 自动构建并部署，几分钟后可在 [gpnulab.github.io](https://gpnulab.github.io) 查看。

::: tip 首次发布
仓库的 Pages 发布源需要设置为 **GitHub Actions**：在仓库 `Settings → Pages → Build and deployment` 中，将 `Source` 选择为 `GitHub Actions`。设置一次即可。
:::

## 新增一篇文档

1. 在 `docs/knowledge/` 下新建 Markdown 文件，例如 `fine-tuning.md`。
2. 在 `docs/.vitepress/config.mts` 的 `sidebar` 中登记页面路径。
3. 执行 `npm run docs:dev` 本地预览，确认无误后提交。

写作格式参考[写作与排版规范](/guide/writing)。
