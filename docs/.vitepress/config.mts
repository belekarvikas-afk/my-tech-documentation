
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'My Tech Documentation',
  description: 'A complete learning hub for DevOps, Cloud and Technology.',

  // GitHub repository name
  base: '/my-tech-documentation/',

  cleanUrls: true,

  head: [
    ['meta', { name: 'theme-color', content: '#0f172a' }]
  ],

  themeConfig: {
    logo: undefined,

    siteTitle: 'My Tech Documentation',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'DevOps', link: '/linux/' },
      { text: 'Cloud', link: '/aws/' },
      { text: 'FinOps', link: '/finops/' }
    ],

    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'Introduction', link: '/' }
        ]
      },
      {
        text: 'DevOps',
        collapsed: false,
        items: [
          { text: 'Linux', link: '/linux/' },
          { text: 'Docker', link: '/docker/' },
          { text: 'Kubernetes', link: '/kubernetes/' },
          { text: 'Jenkins', link: '/jenkins/' },
          { text: 'Terraform', link: '/terraform/' }
        ]
      },
      {
        text: 'Cloud',
        items: [
          { text: 'AWS', link: '/aws/' }
        ]
      },
      {
        text: 'FinOps',
        items: [
          { text: 'FinOps Fundamentals', link: '/finops/' }
        ]
      }
    ],

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ],

    footer: {
      message: 'Built with passion for technology.',
      copyright: 'My Tech Documentation'
    },

    editLink: {
      pattern: 'https://github.com/YOUR_USERNAME/my-tech-documentation/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    lastUpdated: true
  }
})
