# 常用工具清单

本页列出搭建知识库、开发大模型应用与部署站点时常用的工具，按用途分类。工具更新较快，选型时以官方文档为准。

## 本地模型运行

| 工具 | 用途 | 特点 |
| --- | --- | --- |
| [Ollama](https://ollama.com) | 本地运行开源模型 | 安装简单，命令行拉取模型即可使用 |
| [LM Studio](https://lmstudio.ai) | 桌面端模型运行与对话 | 图形界面友好，适合演示与试用 |

适用于离线演示、隐私敏感数据和开发调试。本地小模型的能力与云端大模型仍有差距，按任务选择。

## 应用编排

| 工具 | 用途 | 特点 |
| --- | --- | --- |
| [Dify](https://dify.ai) | 可视化搭建 RAG 与 Agent 应用 | 内置知识库、工作流与 API 发布 |
| [n8n](https://n8n.io) | 自动化流程编排 | 连接各类系统，适合把模型接入业务流程 |

## 开发框架

| 工具 | 用途 | 特点 |
| --- | --- | --- |
| [LangChain](https://www.langchain.com) | 大模型应用开发框架 | 生态完整，组件丰富 |
| [LlamaIndex](https://www.llamaindex.ai) | 数据接入与 RAG 框架 | 文档索引与检索能力强 |

框架能加速原型开发，但也会引入抽象层。建议先理解 RAG 与 Agent 的基本流程，再决定是否使用框架。

## 向量数据库

| 工具 | 适用场景 |
| --- | --- |
| [Chroma](https://www.trychroma.com) | 本地原型、小规模知识库 |
| [Qdrant](https://qdrant.tech) | 中等规模、需要过滤与高性能检索 |
| [pgvector](https://github.com/pgvector/pgvector) | 已有 PostgreSQL，希望减少组件 |

## 文档与站点

| 工具 | 用途 |
| --- | --- |
| [VitePress](https://vitepress.dev) | 本知识库使用的静态站点生成器 |
| [Markdown](https://commonmark.org) | 内容书写格式 |

## 部署与协作

| 工具 | 用途 |
| --- | --- |
| [GitHub Actions](https://github.com/features/actions) | 自动构建与部署 |
| [GitHub Pages](https://pages.github.com) | 托管静态站点 |
| [Docker](https://www.docker.com) | 应用打包与环境隔离 |

## 选型建议

1. **先跑通再优化**：原型阶段选择上手快的工具，验证价值后再考虑性能与可维护性。
2. **减少组件数量**：每增加一个组件，就多一份运维成本。
3. **优先可观测**：选择能记录日志、查看调用链的工具，排查问题会轻松很多。
4. **关注数据边界**：涉及敏感数据时，优先本地部署或确认服务商的合规能力。

::: tip 提醒
工具只是手段。清晰的任务定义、可靠的数据和有效的评估，比换用更先进的工具更重要。
:::
