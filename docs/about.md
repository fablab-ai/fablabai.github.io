# 关于本站

GPNU Lab 知识库用于沉淀团队在教学、科研与工程实践中的可复用内容，目标是一个轻量、可持续维护的内部知识站点。

## 技术栈

| 组件 | 说明 |
| --- | --- |
| [VitePress](https://vitepress.dev) | 静态站点生成器，Markdown 驱动 |
| [Vue 3](https://vuejs.org) | 主题与交互基础 |
| GitHub Actions | 推送后自动构建 |
| GitHub Pages | 静态站点托管 |

## 目录结构

```text
.
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts      # 站点配置与侧边栏
│   │   └── theme/          # 自定义主题与样式
│   ├── public/             # 静态资源（logo、favicon）
│   ├── guide/              # 使用与写作指南
│   ├── knowledge/          # 知识内容
│   └── index.md            # 首页
├── .github/workflows/      # 自动部署工作流
└── package.json
```

## 维护方式

- 内容以 Markdown 维护，提交到 `master` 分支后自动发布。
- 新增页面需要在 `docs/.vitepress/config.mts` 中登记侧边栏。
- 样式与主题变量位于 `docs/.vitepress/theme/custom.css`。

## 反馈与贡献

欢迎通过 [GitHub 仓库](https://github.com/gpnulab/gpnulab.github.io) 提交 Issue 或 Pull Request，指出错误、补充内容或改进排版。

::: tip 内容原则
优先沉淀经过实践验证的方法，注明适用条件；不确定的内容标注来源与更新时间，避免把猜测写成结论。
:::
