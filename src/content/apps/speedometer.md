---
title: Speedometer
tagline: 一个只用来看的测速表，指针带阻尼，支持黑黄与蓝色两套主题。
bundleName: com.verlin.speedometer
version: 2.0.1
released: '2026-08-11'
updated: '2026-11-08'
status: stable
api:
  min: 12
  target: 18
devices:
  - phone
  - tablet
sizeMB: 6.2
category: 工具
tags:
  - Canvas
  - 动效
  - 主题
permissions: []
changelog:
  - version: 2.0.1
    date: '2026-11-08'
    items:
      - 修正高刷屏下指针抖动
  - version: 2.0.0
    date: '2026-08-11'
    items:
      - 重做表盘，改用 Canvas 绘制
      - 加入黑黄 / 蓝色两套主题
featured: false
---

一个刻意做小的应用：只有一个表盘，没有多余页面。指针用阻尼曲线跟随速度值，不是线性插值。

## 实现要点

- 表盘用 `Canvas` 绘制，刻度、数字、指针一次画完，避免大量组件带来的布局开销
- 指针位置用临界阻尼公式推进，`onFrame` 里按实际帧间隔积分，掉帧时不会跳
- 主题切换只换一组颜色常量，不重建组件树
