---
title: bundleName 和调试证书对不上，安装会静默失败
date: '2026-12-01'
summary: 代码里叫 com.talone，证书里写的是 com.talon。少一个字母，DevEco 能编译通过，装到手机上才炸。
tags:
  - 签名
  - 部署
app: YourPipe
series: 鸿蒙踩坑记录
---

现象很有迷惑性：`hvigor` 打包一路绿灯，`hdc install` 也不报权限错误，但应用起来就是闪退，或者干脆不出现在桌面上。

## 根因

签名证书（`.p7b` profile）里绑定的 bundleName，必须和 `AppScope/app.json5` 里的完全一致。差一个字母，系统在安装阶段做签名校验时就会判为不匹配。

```ets
// AppScope/app.json5
{
  "app": {
    "bundleName": "com.talone.yourpipe",
    "vendor": "verlin",
    "versionCode": 1000000,
    "versionName": "1.0.0"
  }
}
```

我之前把 `com.talon` 和 `com.talone` 混用了：证书是早先申请的，代码后来改过名，两边没同步。

## 怎么确认

不要靠眼睛比对。把两边的值打出来看：

```bash
# 看证书里绑定的包名
hdc shell bm dump -n com.talone.yourpipe | head -20

# 看实际安装的包信息
hdc shell bm dump -a | grep talon
```

如果 `bm dump -n` 直接提示找不到应用，说明包根本没装上，问题在安装阶段而不是运行阶段。

## 解决

两条路，选一条：

1. **改代码，去迁就证书**：把 `app.json5` 里的 bundleName 改回证书里的值，重新同步
2. **换证书，去迁就代码**：在 DevEco 里重新生成调试证书，profile 会自动带上当前的 bundleName

我选了第二条，因为改名之后的包名更符合命名习惯。注意重新签名后要把旧的 `build` 目录清掉，否则增量构建可能还带着旧签名产物。

> 判断依据：报错信息里出现 `signature verify failed` 或者 `bundlename mismatch`，基本就是这个问题，不用去查权限和 API 版本。
