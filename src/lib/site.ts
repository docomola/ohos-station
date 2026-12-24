import { u } from './url';

export const SITE = {
  name: '鸿蒙站',
  latin: 'OHOS STATION',
  tagline: '鸿蒙原生应用的发布台，与开发路上的笔记。',
  description:
    '鸿蒙原生应用发布与技术笔记站：应用下载、兼容性矩阵、安装说明，以及 ArkTS / ArkUI / 签名部署的实战记录。',
  author: 'VERLIN',
  // 部署后改这里，或设置 SITE_URL 环境变量
  locale: 'zh-CN',
  nav: [
    { label: '应用', href: u('/apps/') },
    { label: '笔记', href: u('/notes/') },
    { label: '文档', href: u('/docs/') },
    { label: '更新', href: u('/changelog/') },
  ],
};

export const DEVICE_LABEL: Record<string, string> = {
  phone: '手机',
  tablet: '平板',
  '2in1': 'PC / 二合一',
  wearable: '穿戴',
};

export const STATUS_LABEL: Record<string, string> = {
  stable: '正式版',
  beta: '测试版',
  archived: '已归档',
};

export function fmtDate(input: string): string {
  const d = new Date(`${input}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return input;
  return `${d.getUTCFullYear()} 年 ${d.getUTCMonth() + 1} 月 ${d.getUTCDate()} 日`;
}

export function fmtShort(input: string): string {
  return input.replace(/-/g, '.');
}

export function readingTime(body = ''): number {
  const chars = body.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 420));
}
