---
title: YourPipe
tagline: 鸿蒙版 YouTube 客户端，取流链路自建，播放器 UI 全部原生实现。
bundleName: com.talone.yourpipe
version: 0.9.3
released: '2026-10-04'
updated: '2026-12-01'
status: beta
api:
  min: 14
  target: 20
devices:
  - phone
sizeMB: 42.6
category: 影音
tags:
  - 视频
  - 取流
  - 手势
hapUrl: https://github.com/verlin/yourpipe-harmony/releases
permissions:
  - name: ohos.permission.INTERNET
    why: 请求视频列表与取流接口
  - name: ohos.permission.GET_NETWORK_INFO
    why: 在移动网络下提示是否继续播放
changelog:
  - version: 0.9.3
    date: '2026-12-01'
    items:
      - 统一 bundleName 与调试证书，修复安装后被系统判定签名不一致
      - 播放器加入双击暂停与横向滑动调速
  - version: 0.9.0
    date: '2026-10-04'
    items:
      - 首个对外测试版
      - 支持 1080p 以内清晰度切换
featured: true
---

基于开源前端播放器思路做的鸿蒙原生客户端，取流在端内完成，界面完全用 ArkUI 画，不复用网页。

## 当前状态

还是测试版。核心链路——列表、取流、播放、进度记忆——已经跑通，剩下的是稳定性打磨。

## 已知限制

- 只适配手机，平板和 2in1 还没做布局
- 分片取流的重试策略比较粗糙，弱网下首帧会慢
- 后台播放需要在设置里手动开
