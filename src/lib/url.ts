/**
 * 站内链接前缀工具。
 *
 * GitHub Pages 的项目站点部署在子路径（如 /ohos-station/），
 * 写死的 `/apps` 在这种部署下会指向域名根而 404。
 * 所有站内链接都过一遍 u()，本地开发（base = '/'）时行为完全不变。
 */
const RAW_BASE = import.meta.env.BASE_URL || '/';

/** 规范化后的 base：总是以 '/' 开头、以 '/' 结尾。 */
const BASE = `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');

/** 给站内绝对路径拼上 base；外链、锚点、相对路径原样返回。 */
export function u(path: string): string {
  if (!path.startsWith('/')) return path;
  if (BASE === '/') return path;
  return BASE.replace(/\/$/, '') + path;
}
