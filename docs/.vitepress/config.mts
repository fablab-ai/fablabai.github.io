import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'GPNU Lab 知识库',
  description: 'GPNU Lab 团队知识库：大模型基础、提示词工程、RAG、Agent 与工程实践',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'GPNU Lab 知识库',
    nav: [
      { text: '首页', link: '/' },
      { text: '知识库', link: '/knowledge/', activeMatch: '^/knowledge/' },
      { text: '使用指南', link: '/guide/', activeMatch: '^/guide/' },
      { text: '关于', link: '/about' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '使用指南',
          items: [
            { text: '知识库介绍', link: '/guide/' },
            { text: '写作与排版规范', link: '/guide/writing' },
          ],
        },
      ],
      '/knowledge/': [
        {
          text: '知识地图',
          items: [{ text: '知识库导航', link: '/knowledge/' }],
        },
        {
          text: '大模型基础',
          items: [{ text: '核心概念', link: '/knowledge/llm-basics' }],
        },
        {
          text: '应用实践',
          items: [
            { text: '提示词工程', link: '/knowledge/prompt-engineering' },
            { text: 'RAG 检索增强生成', link: '/knowledge/rag' },
            { text: 'Agent 与工具调用', link: '/knowledge/agent' },
          ],
        },
        {
          text: '工具与资源',
          items: [{ text: '常用工具清单', link: '/knowledge/tools' }],
        },
      ],
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'short' },
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    externalLinkIcon: true,
    footer: {
      message: '基于 VitePress 构建 · 内容持续更新',
      copyright: '© 2026 GPNU Lab',
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/gpnulab' }],
  },
})
