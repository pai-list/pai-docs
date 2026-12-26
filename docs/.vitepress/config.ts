import { defineConfig } from 'vitepress';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  title: 'PAI',
  description: 'Build, deploy, and monetize trustworthy AI agents on Pi Network.',
  base: process.env.VITEPRESS_BASE || (isGitHubPages ? '/pai-docs/' : '/'),
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,
  appearance: 'force-dark',
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      dir: 'ltr',
    },
    ar: {
      label: 'العربية',
      lang: 'ar',
      dir: 'rtl',
      link: '/ar/',
      title: 'وثائق PAI',
      description:
        'بناء ونشر وتحقيق الدخل من وكلاء الذكاء الاصطناعي الموثوقين على شبكة Pi.',
      themeConfig: {
        siteTitle: 'وثائق PAI',
        nav: [
          { text: 'الأدلة', link: '/guides/verify-agent' },
          { text: 'المرجع', link: '/reference/pai-core' },
          { text: 'البروتوكولات', link: '/protocols/ppp', activeMatch: '/protocols/' },
          { text: 'المنظومة', link: '/ecosystem/pai-list' },
          { text: 'GitHub ↗', link: 'https://github.com/pai-list' },
        ],
        outline: { level: [2, 3], label: 'في هذه الصفحة' },
        footer: {
          message: 'صادر بموجب رخصة Pi مفتوحة المصدر.',
          copyright: 'حقوق النشر © 2026 PAI List',
        },
      },
    },
    zh: {
      label: '中文',
      lang: 'zh',
      dir: 'ltr',
      link: '/zh/',
      title: 'PAI 文档',
      description: '在 Pi Network 上构建、部署并变现可信 AI 智能体。',
      themeConfig: {
        siteTitle: 'PAI 文档',
        nav: [
          { text: '指南', link: '/guides/verify-agent' },
          { text: '参考', link: '/reference/pai-core' },
          { text: '协议', link: '/protocols/ppp', activeMatch: '/protocols/' },
          { text: '生态', link: '/ecosystem/pai-list' },
          { text: 'GitHub ↗', link: 'https://github.com/pai-list' },
        ],
        outline: { level: [2, 3], label: '本页目录' },
        footer: {
          message: '基于 Pi 开源许可证发布。',
          copyright: '版权所有 © 2026 PAI List',
        },
      },
    },
    hi: {
      label: 'हिन्दी',
      lang: 'hi',
      dir: 'ltr',
      link: '/hi/',
      title: 'PAI दस्तावेज़',
      description: 'Pi Network पर विश्वसनीय AI एजेंट बनाएं, तैनात करें और मुद्रीकृत करें।',
      themeConfig: {
        siteTitle: 'PAI दस्तावेज़',
        nav: [
          { text: 'गाइड', link: '/guides/verify-agent' },
          { text: 'संदर्भ', link: '/reference/pai-core' },
          { text: 'प्रोटोकॉल', link: '/protocols/ppp', activeMatch: '/protocols/' },
          { text: 'इकोसिस्टम', link: '/ecosystem/pai-list' },
          { text: 'GitHub ↗', link: 'https://github.com/pai-list' },
        ],
        outline: { level: [2, 3], label: 'इस पृष्ठ पर' },
        footer: {
          message: 'Pi ओपन सोर्स लाइसेंस के तहत जारी।',
          copyright: 'कॉपीराइट © 2026 PAI List',
        },
      },
    },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#0a0d14' }],
    ['meta', { property: 'og:title', content: 'PAI Documentation' }],
    ['meta', { property: 'og:description', content: 'The agent layer for Pi Network.' }],
  ],
  themeConfig: {
    logo: '/mark.svg',
    siteTitle: 'PAI Docs',
    search: {
      provider: 'local',
      options: {
        detailedView: true,
        translations: {
          button: { buttonText: 'Search', buttonAriaLabel: 'Search documentation' },
        },
        locales: {
          ar: {
            translations: {
              button: { buttonText: 'بحث', buttonAriaLabel: 'ابحث في الوثائق' },
              modal: {
                noResultsText: 'لا توجد نتائج مطابقة',
                resetButtonTitle: 'إعادة تعيين البحث',
                footer: {
                  selectText: 'اختيار',
                  navigateText: 'تنقّل',
                  closeText: 'إغلاق',
                },
              },
            },
          },
          zh: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '未找到相关结果',
                resetButtonTitle: '清除搜索条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
          hi: {
            translations: {
              button: { buttonText: 'खोजें', buttonAriaLabel: 'दस्तावेज़ खोजें' },
              modal: {
                noResultsText: 'कोई परिणाम नहीं मिला',
                resetButtonTitle: 'खोज रीसेट करें',
                footer: {
                  selectText: 'चुनें',
                  navigateText: 'नेविगेट करें',
                  closeText: 'बंद करें',
                },
              },
            },
          },
        },
      },
    },
    nav: [
      { text: 'Guides', link: '/guides/verify-agent' },
      { text: 'Reference', link: '/reference/pai-core' },
      { text: 'Protocols', link: '/protocols/ppp', activeMatch: '/protocols/' },
      { text: 'Ecosystem', link: '/ecosystem/pai-list' },
      { text: 'GitHub ↗', link: 'https://github.com/pai-list' },
    ],
    sidebar: {
      '/getting-started/': section('Getting started', [
        ['Overview', '/getting-started/overview'],
        ['Installation', '/getting-started/installation'],
        ['Your first agent', '/getting-started/your-first-agent'],
        ['Pi wallet setup', '/getting-started/pi-wallet-setup'],
      ]),
      '/core-concepts/': section('Core concepts', [
        ['Architecture', '/core-concepts/architecture'],
        ['Skills', '/core-concepts/skills'],
        ['Identity', '/core-concepts/identity'],
        ['Trust & verification', '/core-concepts/trust'],
      ]),
      '/guides/': section('Guides', [
        ['Verification agent', '/guides/verify-agent'],
        ['Trust agent', '/guides/trust-agent'],
        ['Identity agent', '/guides/identity-agent'],
        ['Payment agent', '/guides/payment-agent'],
        ['Testing agents', '/guides/testing-agents'],
        ['Production deployment', '/guides/production-deployment'],
      ]),
      '/reference/': section('Reference', [
        ['@pai/core', '/reference/pai-core'],
        ['@pai/verify', '/reference/pai-verify'],
        ['@pai/identity', '/reference/pai-identity'],
        ['@pai/payments', '/reference/pai-payments'],
        ['PAI CLI', '/reference/pai-cli'],
        ['PAI MCP', '/reference/pai-mcp'],
        ['Configuration', '/reference/configuration'],
      ]),
      '/tutorials/': section('Tutorials', [
        ['Hackathon guide', '/tutorials/hackathon-guide'],
        ['Monetization', '/tutorials/monetization'],
        ['ACP integration', '/tutorials/acp-integration'],
        ['Pi Browser deploy', '/tutorials/pi-browser-deploy'],
      ]),
      '/ecosystem/': section('Ecosystem', [
        ['PAI List', '/ecosystem/pai-list'],
        ['Contributing', '/ecosystem/contributing'],
        ['Security', '/ecosystem/security'],
        ['Roadmap', '/ecosystem/roadmap'],
        ['Changelog', '/ecosystem/changelog'],
      ]),
      '/protocols/ppp/': section('PAI Protocol (PPP)', [
        ['Overview', '/protocols/ppp'],
        ['Message Format', '/protocols/ppp/spec/message-format'],
        ['Header', '/protocols/ppp/spec/header'],
        ['Body', '/protocols/ppp/spec/body'],
        ['Receipt & TrustChain', '/protocols/ppp/spec/receipt'],
        ['Routing', '/protocols/ppp/spec/routing'],
        ['Error Handling', '/protocols/ppp/spec/error-handling'],
        ['Executive Summary', '/protocols/ppp/whitepaper/executive-summary'],
        ['Architecture', '/protocols/ppp/whitepaper/architecture'],
      ]),
      '/protocols/openidentity/': section('OpenIdentity Protocol', [
        ['Overview', '/protocols/openidentity'],
        ['Getting Started', '/protocols/openidentity/guide/getting-started'],
        ['Architecture', '/protocols/openidentity/guide/architecture'],
        ['Identity Primer', '/protocols/openidentity/guide/identity-primer'],
        ['DID Method', '/protocols/openidentity/guide/did-method'],
        ['TrustChain', '/protocols/openidentity/guide/trustchain'],
        ['Passport', '/protocols/openidentity/guide/passport'],
        ['Quickstart', '/protocols/openidentity/guide/guides/quickstart'],
        ['Integration', '/protocols/openidentity/guide/guides/integration'],
        ['SDK Setup', '/protocols/openidentity/guide/guides/sdk-setup'],
        ['Pi KYC', '/protocols/openidentity/guide/guides/pi-kyc'],
        ['Passport Verify', '/protocols/openidentity/guide/guides/passport-verify'],
        ['Trust Score', '/protocols/openidentity/guide/guides/trust-score'],
        ['Auth API', '/protocols/openidentity/reference/auth'],
        ['Memory API', '/protocols/openidentity/reference/memory'],
        ['Verify API', '/protocols/openidentity/reference/verify'],
        ['Webhooks', '/protocols/openidentity/reference/webhooks'],
        ['DID Spec', '/protocols/openidentity/reference/did-spec'],
        ['Passport Schema', '/protocols/openidentity/reference/passport-schema'],
        ['TrustChain API', '/protocols/openidentity/reference/trustchain'],
        ['Errors', '/protocols/openidentity/reference/errors'],
        ['Rate Limits', '/protocols/openidentity/reference/rate-limits'],
      ]),
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/pai-list' }],
    footer: {
      message: 'Released under the Pi Open Source License.',
      copyright: 'Copyright © 2026 PAI List',
    },
    editLink: {
      pattern: 'https://github.com/pai-list/pai-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
    outline: { level: [2, 3], label: 'On this page' },
  },
  vite: {
    build: {
      target: 'es2022',
    },
    css: {
      postcss: {},
    },
  },
});

function section(text: string, items: [string, string][]) {
  return [{ text, items: items.map(([text, link]) => ({ text, link })) }];
}
