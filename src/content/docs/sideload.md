---
title: HAP 怎么装到手机上
group: 签名与部署
order: 4
summary: 三条路：IDE 运行、hdc 安装、应用市场。前两条需要开发者模式，第三条才是给用户用的。
---

HAP 不是 APK，双击打不开，也不能直接丢进手机文件管理器安装。分清楚「自己装」和「给别人装」是两件事。

## 自己装（开发阶段）

**DevEco 直接运行**：最省事。连上设备点运行，签名、安装、启动一条龙。

**hdc 命令行**：

```bash
hdc list targets
hdc install entry-default-signed.hap
hdc shell aa start -a EntryAbility -b com.example.app
```

注意要装 **signed** 的那个包，未签名的会被直接拒绝。

## 给别人装

普通用户没有开发者模式，所以只有一条正经路径：**上架华为应用市场**。

在自己站点上提供 HAP 直链，本质上只适合开发者之间的分发，页面里必须写清楚需要开发者模式，否则用户下载完只会觉得是坏文件。

## 版本升级

`hdc install` 覆盖安装时，新包的 `versionCode` 必须大于等于已安装版本，否则会报版本降级错误。真遇到就先用 `hdc uninstall` 卸掉再装。

> 卸载会清掉应用沙箱里的数据。测试时如果在意登录态或缓存，别随手卸。
