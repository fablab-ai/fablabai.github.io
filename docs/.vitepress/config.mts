import { defineConfig } from 'vitepress'

const GITHUB_URL = 'https://github.com/gpnulab'

export default defineConfig({
  lang: 'zh-CN',
  title: 'GPNULab｜广师大开源工具箱',
  description:
    'GPNULab 广师大开源工具箱：面向教师、师范生与青少年，提供 AI 科研、科创教学、开源硬件与虚拟实验工具。开源共享，智创未来。',
  appearance: false,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#145A96' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'GPNULab',
    nav: [
      { text: '首页', link: '/' },
      { text: 'AI科研', link: '/tools/ai-research.html', activeMatch: '^/tools/ai-research' },
      { text: '科创课堂', link: '/tools/maker-classroom.html', activeMatch: '^/tools/maker-classroom' },
      { text: '师范生实践', link: '/tools/teacher-practice.html', activeMatch: '^/tools/teacher-practice' },
      { text: '虚拟电路实验室', link: '/tools/virtual-lab.html', activeMatch: '^/tools/virtual-lab' },
      { text: '开源项目', link: '/projects.html', activeMatch: '^/projects' },
      { text: '关于我们', link: '/about.html', activeMatch: '^/about' },
    ],
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索本站' },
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
    externalLinkIcon: true,
    footer: {
      message: `开源共享 · 智创未来 · <a href="${GITHUB_URL}" target="_blank" rel="noreferrer">GitHub 开源组织</a> · <a href="/projects.html">开源项目</a> · <a href="/about.html">关于我们</a>`,
      copyright:
        '© 2026 GPNULab 广师大开源工具箱 · 联系邮箱：待公布<br>本站内容版权归 GPNULab 所有，开源协议将在正式发布时公布 · 广东技术师范大学相关单位信息须经授权后展示',
    },
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
  },
})
