import { defineConfig } from 'vitepress'

const GITHUB_URL = 'https://github.com/gpnulab'

export default defineConfig({
  lang: 'zh-CN',
  title: 'GPNULab｜广师大开源工具箱',
  description:
    'GPNULab 广师大开源工具箱：面向教师、师范生与青少年，提供 AI 科研、科创教学、3D 教学、虚拟电路与机器人实验工具。开源共享，智创未来。',
  appearance: 'dark',
  lastUpdated: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'GPNULab',
    nav: [
      { text: '首页', link: '/' },
      { text: 'AI科研工具箱', link: '/tools/ai-research.html', activeMatch: '^/tools/ai-research' },
      { text: '科创教学工具箱', link: '/tools/maker-classroom.html', activeMatch: '^/tools/(maker-classroom|teacher-practice)' },
      { text: '3D教学实验工具', link: '/tools/3d-lab.html', activeMatch: '^/tools/3d-lab' },
      { text: '虚拟电路实验工具', link: '/tools/virtual-lab.html', activeMatch: '^/tools/virtual-lab' },
      { text: '虚拟机器人实验工具', link: '/tools/robot-lab.html', activeMatch: '^/tools/robot-lab' },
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
      message: `开源共享 · 智创未来 · <a href="/projects.html">开源项目</a> · <a href="/about.html">关于我们</a>`,
      copyright:
        '© 2026 GPNULab 广师大开源工具箱 · <br>本站内容版权归 GPNULab 所有，开源协议将在正式发布时公布 ',
    },
    socialLinks: [{ icon: 'github', link: GITHUB_URL }],
  },
})
