---
title: 第一个页面与路由
group: 开始
order: 2
summary: Stage 模型下的页面注册、路由跳转，以及 Navigation 和 router 该怎么选。
---

Stage 模型里，每个页面都要在 `main_pages.json` 里注册，否则跳转时白屏——这个坑几乎人人踩一次。

## 注册页面

```json
{
  "src": [
    "pages/Index",
    "pages/Detail"
  ]
}
```

文件路径相对于 `src/main/ets/`，不带扩展名。

## 两种跳转方式

**router**：适合页面数量少、跳转关系简单的场景。

```ets
import router from '@ohos.router';

router.pushUrl({ url: 'pages/Detail', params: { id: 42 } });
```

**Navigation**：推荐。支持分栏布局，平板和折叠屏上表现更好。

```ets
Navigation(this.pathStack) {
  // 内容
}
.mode(NavigationMode.Auto)
```

## 怎么选

| 场景 | 选择 |
| --- | --- |
| 手机单栏、页面少于 10 个 | router 够用 |
| 需要平板分栏 | Navigation |
| 需要路由拦截、转场自定义 | Navigation |

> 一旦选了 Navigation，建议全站统一，不要两种混用。混用之后返回栈的行为很难预测。
