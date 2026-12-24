---
title: 环境搭建
group: 开始
order: 1
summary: 从装 DevEco Studio 到跑起第一个真机应用，把容易卡住的几处先标出来。
---

这一节只讲「能跑起来」这条最短路径，不铺开讲工程结构。

## 需要什么

| 项 | 版本 | 说明 |
| --- | --- | --- |
| DevEco Studio | 5.0 及以上 | 自带 hvigor、ohpm、hdc |
| SDK | API 12 起 | 按目标设备选，装多个版本也没关系 |
| 真机 | 任意 HarmonyOS NEXT 设备 | 模拟器能跑但不代表真机能跑 |

## 步骤

1. 装 DevEco Studio，首次启动时按引导下载 SDK
2. 新建工程，模板选 `Empty Ability`
3. 手机打开「设置 → 关于手机」，连点版本号进入开发者模式
4. 打开「开发者选项 → USB 调试」，用数据线连电脑
5. DevEco 右上角选中设备，点运行

## 容易卡住的地方

- **设备列表是空的**：先跑 `hdc list targets`，没有输出说明线或驱动的问题，不是 IDE 的问题
- **提示签名失败**：DevEco 会自动生成调试证书，放在 `.ohos/config/`，如果之前手动改过签名配置，把它删掉重新生成
- **ohpm 安装超时**：公司网络下要给 ohpm 配代理，配置在 `~/.ohpm/.ohpmrc`

## 验证装好了

```bash
node -v          # hvigor 依赖 Node
hdc -v           # 能出版本号就行
ohpm -v
```
