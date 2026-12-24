# OHOS Station

鸿蒙原生应用发布站 + 开发笔记与文档库。

- 发布侧：应用列表、详情页（下载面板 / 兼容性矩阵 / 权限清单 / 更新日志）
- 知识侧：开发笔记（按年 + 标签 + TOC）、体系文档（左侧章节树）、Pagefind 全文搜索
- 纯静态输出，零运行时后端

## 技术栈

Astro 7 · Tailwind CSS v4 · React islands（仅动效与导航）· Pagefind · Sora + 思源黑体（npm 打包，无 CDN）

## 本地开发

```bash
npm install
npm run dev        # 开发服务 http://127.0.0.1:4330
npm run build      # 构建 + 生成 Pagefind 搜索索引到 dist/
npm run preview    # 预览 http://127.0.0.1:4331
```

## 内容

| 目录 | 用途 |
|---|---|
| `src/content/apps/` | 应用条目（`bundleName` `version` `api` `devices` `permissions` `changelog` …） |
| `src/content/notes/` | 开发笔记，Markdown，`ets`/`arkts` 代码块会自动按 TS 高亮 |
| `src/content/docs/` | 体系文档，`group` + `order` 自动生成左侧章节树 |

站点配置集中在 `src/data/site.ts`（品牌、导航、页脚）。

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建并发布到 GitHub Pages：

- `SITE_URL` = `https://<owner>.github.io`
- `BASE_PATH` = `/<仓库名>`（项目站子路径；本地不设，即 `/`）

站内链接统一经 `src/lib/url.ts` 的 `u()` 拼前缀，部署到根路径或子路径都能用。
