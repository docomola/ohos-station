---
title: ArkTS V2 装饰器迁移，@Param 不是 V1 的 @Prop
date: '2026-11-20'
summary: 把 V1 的状态管理直接换成 V2 会踩坑：@Param 是只读的，想改只能在父组件改。
tags:
  - ArkTS
  - 状态管理
series: 鸿蒙踩坑记录
---

V1 迁 V2 最容易想当然的地方，是把 `@Prop` 直接换成 `@Param`，然后发现子组件里赋值报错。

## 对应关系

| V1 | V2 | 说明 |
| --- | --- | --- |
| `@State` | `@Local` | 组件内部状态 |
| `@Prop` | `@Param` | 父传子，**子组件只读** |
| `@Link` | `@Param` + `@Event` | 双向拆成「值 + 回调」 |
| `@Observed` | `@ObservedV2` | 类级别的可观察 |
| `@ObjectLink` | `@Trace` | 字段级别的追踪 |

关键差异在第三行：V2 里没有双向绑定这个概念，父子之间的回写必须显式用一个事件回调。

## 写法对比

V1 里子组件可以直接改 `@Link`：

```ets
@Component
struct Stepper {
  @Link value: number

  build() {
    Button('+1').onClick(() => { this.value += 1 })
  }
}
```

V2 里 `@Param` 是只读的，得这么写：

```ets
@ComponentV2
struct Stepper {
  @Param value: number = 0
  @Event onValueChange: (v: number) => void = () => {}

  build() {
    Button('+1').onClick(() => { this.onValueChange(this.value + 1) })
  }
}
```

## 顺带的两个细节

- `@Param` 必须给默认值，或者标 `@Require`，否则编译期就过不去
- `@Event` 的默认值要给一个空函数，不要留 `undefined`，不然在没传回调的场合点一下就是运行时崩溃

> 迁移顺序建议：先换装饰器，跑通编译；再逐个处理双向绑定。两件事一起改，报错会互相掩盖。
