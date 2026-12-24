---
title: 调试签名是怎么生成的
group: 签名与部署
order: 3
summary: DevEco 自动生成的调试证书放在哪、绑定了什么，以及换机器之后为什么会失效。
---

调试签名不是「随便签一下」，它绑定了设备 UDID 和 bundleName，这也是换机器之后经常失效的原因。

## 自动生成的位置

```
.ohos/config/
├── default_*.p12          密钥库
├── default_*.cer          证书
├── default_*.p7b          profile
└── *.json                 签名配置
```

DevEco 首次运行时自动生成，不用手动申请。

## profile 里绑了什么

- `bundle-name`：与 `app.json5` 里的 bundleName 必须完全一致
- `device-ids`：调试设备的 UDID 列表
- `type`：`debug` 或 `release`

## 换机器/换设备之后

新设备没在 `device-ids` 里，装上去会报签名校验失败。处理方式是在 DevEco 里重新生成一次调试证书，它会自动带上当前连接的设备。

## 别把调试证书提交进仓库

`.ohos/config/` 应该在 `.gitignore` 里。调试证书含私钥，泄露之后任何人都能签出以你的 bundleName 发布的应用。

```text
.ohos/
build/
node_modules/
```
