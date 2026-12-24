---
title: hdc install 报 9568320，先别怀疑代码
date: '2026-11-12'
summary: 安装失败的绝大多数原因在签名和版本号，不在业务代码。附一张常见错误码对照。
tags:
  - 部署
  - hdc
series: 鸿蒙踩坑记录
---

`hdc install` 的错误码长得都差不多，但成因分得很开。先把码对上，能省掉一轮瞎猜。

## 常见错误码

| 错误码 | 含义 | 处理 |
| --- | --- | --- |
| 9568320 | 签名校验失败 | 检查证书与 bundleName 是否一致 |
| 9568259 | 版本号降级 | 把 `versionCode` 调大，或先卸载旧版 |
| 9568332 | 设备空间不足 | 清理 `/data/local/tmp` 下的旧包 |
| 9568305 | 设备 API 版本低于应用要求 | 改 `compatibleSdkVersion` 或换设备 |

## 执行前先确认设备连上了

```bash
hdc list targets
hdc shell param get const.product.software.version
```

第二条能拿到设备的系统版本，和 `build-profile.json5` 里的 `compatibleSdkVersion` 对一下，比猜快。

## 一个容易被忽略的点

`hdc install` 传绝对路径时，在某些 shell 环境里会被拼两遍路径，最后报 `no such file`。改成先 `cd` 到包所在目录，再传相对文件名：

```bash
cd entry/build/default/outputs/default
hdc install entry-default-signed.hap
```

> 如果错误码不在上面这张表里，先跑 `hdc hilog` 抓一段日志，关键字搜 `install`，通常能看到更具体的原因。
