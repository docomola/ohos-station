import { u } from '../lib/url';

/**
 * 站点级配置：品牌、导航、页脚、联系方式。
 * 布局、SEO 头、页头页脚都读这里，改一处全站生效。
 * 结构取自 Peaky 模板的 src/data/site.ts。
 */

export interface Link {
  label: string;
  href: string;
}

/** 页头「浏览」下拉菜单的一列。 */
export interface MenuGroup {
  title: string;
  links: Link[];
}

export const site = {
  name: 'OHOS Station',
  tagline: '鸿蒙应用发布与开发笔记',
  description:
    '鸿蒙原生应用的发布站与知识库：应用下载、兼容性说明、开发笔记与体系文档。',
  locale: 'zh-CN',
  /** 需与 theme.css 的 --color-bg 保持一致 */
  themeColor: '#05071a',
  ogImage: null as string | null,
} as const;

export const header = {
  brand: site.name,
  homeHref: u('/'),
  menuLabel: '浏览',
  menu: [
    {
      title: '应用',
      links: [
        { label: '全部应用', href: u('/apps') },
        { label: '更新日志', href: u('/changelog') },
      ],
    },
    {
      title: '知识',
      links: [
        { label: '开发笔记', href: u('/notes') },
        { label: '体系文档', href: u('/docs') },
        { label: '搜索', href: u('/search') },
      ],
    },
    {
      title: '关于',
      links: [
        { label: '标签', href: u('/tags/ArkTS') },
        { label: 'RSS', href: u('/rss.xml') },
      ],
    },
  ] satisfies MenuGroup[],
  links: [
    { label: '应用', href: u('/apps') },
    { label: '笔记', href: u('/notes') },
    { label: '文档', href: u('/docs') },
  ] satisfies Link[],
  cta: { label: '下载应用', href: u('/apps') } satisfies Link,
};

export type SocialName = 'github' | 'rss';

export const footer = {
  brand: site.name,
  homeHref: u('/'),
  tagline: '鸿蒙应用发布与开发笔记，一个安静、清楚的知识站',
  primaryLinks: [
    { label: '全部应用', href: u('/apps') },
    { label: '开发笔记', href: u('/notes') },
    { label: '体系文档', href: u('/docs') },
  ] satisfies Link[],
  legalLinks: [
    { label: '更新日志', href: u('/changelog') },
    { label: '搜索', href: u('/search') },
  ] satisfies Link[],
  copyright: ['© 2026 OHOS Station.', '保留所有权利'],
  socials: [
    { name: 'github', label: 'GitHub', href: 'https://github.com/docomola/ohos-station' },
    { name: 'rss', label: 'RSS 订阅', href: u('/rss.xml') },
  ] satisfies { name: SocialName; label: string; href: string }[],
};
