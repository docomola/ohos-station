---
title: 维基百科
tagline: 五标签页结构的鸿蒙原生维基百科客户端，支持离线缓存与多语言切换。
bundleName: com.verlin.wiki
version: 1.2.0
released: '2026-09-18'
updated: '2026-11-26'
status: stable
api:
  min: 12
  target: 20
devices:
  - phone
  - tablet
sizeMB: 18.4
category: 阅读
tags:
  - ArkTS
  - 离线缓存
  - 多语言
hapUrl: https://github.com/verlin/wiki-harmony/releases
permissions:
  - name: ohos.permission.INTERNET
    why: 拉取条目正文与图片资源
  - name: ohos.permission.DISTRIBUTED_DATASYNC
    why: 可选，多设备同步阅读进度
changelog:
  - version: 1.2.0
    date: '2026-11-26'
    items:
      - 加入离线缓存，断网时可以读已访问过的条目
      - 修复平板分栏布局下侧栏滚动错位
  - version: 1.1.0
    date: '2026-10-12'
    items:
      - 支持 12 种语言切换
      - 搜索框加入本地历史记录
  - version: 1.0.0
    date: '2026-09-18'
    items:
      - 首个正式版，五个标签页：首页、随机、附近、收藏、设置
featured: true
---

一个按鸿蒙设计语言重写的维基百科客户端。不是 WebView 套壳，条目正文在本地解析成组件树后渲染。

## 做了什么

- **五标签页导航**：首页、随机、附近、收藏、设置，用 `Tabs` + `TabContent`，标签栏贴近底部安全区
- **离线缓存**：条目 HTML 转成结构化 JSON 后落盘，图片走独立的缓存目录，设置里可以指定上限
- **多语言**：界面文案走 `resources/base/element/string.json`，条目语言单独切换

## 已知限制

- 附近功能依赖定位权限，未授权时该标签页显示引导页而不是空列表
- 首次冷启动时首页需要联网拉取推荐条目，没有本地兜底
