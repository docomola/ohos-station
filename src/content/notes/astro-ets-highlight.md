---
title: 让 Astro 认识 .ets：给 ArkTS 代码加高亮
date: '2026-11-05'
summary: Shiki 没有 ArkTS 语法。与其等官方支持，不如在 remark 阶段把 ets 别名成 ts，成本不到二十行。
tags:
  - Astro
  - 工具链
series: 建站记录
---

这个站本身是用 Astro 搭的，所以第一个要解决的问题就是：笔记里的代码块怎么写 `ets` 才不会变成一片灰。

## 现状

Shiki 内置的语言列表里没有 `arkts` 也没有 `ets`。代码块写成 ` ```ets ` 时，它会退化成纯文本，一行都不着色。

## 解决思路

ArkTS 是 TypeScript 的超集，语法层面几乎完全重叠，差别主要在 `struct` 关键字和 `@Component` 这类装饰器。把语言标识改成 `ts`，装饰器能正常着色，`struct` 会被当成普通标识符——这个损失可以接受。

在 remark 阶段改 `lang` 字段，早于 Shiki 处理，所以能生效：

```js
const ALIASES = new Set(['ets', 'arkts', 'arkui']);

function walk(node) {
  if (node.type === 'code' && typeof node.lang === 'string') {
    const lang = node.lang.split(/\s+/)[0].toLowerCase();
    if (ALIASES.has(lang)) node.lang = 'ts';
  }
  if (Array.isArray(node.children)) node.children.forEach(walk);
}

export default function remarkArkts() {
  return (tree) => walk(tree);
}
```

然后在 `astro.config.mjs` 里挂上去：

```js
export default defineConfig({
  markdown: {
    remarkPlugins: [remarkArkts],
    shikiConfig: { theme: 'github-dark', wrap: true },
  },
});
```

## 效果核对

改完之后，`@ComponentV2`、`@Param` 这些装饰器有颜色，类型注解正常，字符串和注释也能区分。唯一没着上色的是 `struct`，它被当作普通标识符。

> 如果以后 Shiki 官方支持了 ArkTS，把这层别名拆掉即可，正文里的写法不用动。
