---
title: ArkTS V2 状态管理速查
group: 语言与框架
order: 5
summary: '@Local、@Param、@Event、@ObservedV2、@Trace 各自管什么，配一张 V1 对照表。'
---

V2 的状态管理把「值」和「变更通知」拆开了，理解这一点，剩下的装饰器各归其位。

## 五个核心装饰器

| 装饰器 | 作用域 | 说明 |
| --- | --- | --- |
| `@ComponentV2` | 组件 | V2 组件的入口，不能和 `@Component` 混用 |
| `@Local` | 组件内部 | 替代 V1 的 `@State` |
| `@Param` | 父传子 | 只读，替代 `@Prop` |
| `@Event` | 子传父 | 回调，配合 `@Param` 实现双向 |
| `@ObservedV2` + `@Trace` | 类 | 类可观察，字段级追踪 |

## 一个完整的双向例子

```ets
@ObservedV2
class Model {
  @Trace count: number = 0
}

@ComponentV2
struct Counter {
  @Param model: Model = new Model()
  @Event onReset: () => void = () => {}

  build() {
    Column({ space: 12 }) {
      Text(`${this.model.count}`)
      Button('+1').onClick(() => { this.model.count += 1 })
      Button('重置').onClick(() => this.onReset())
    }
  }
}
```

`@Trace` 标记的字段变化会直接触发 UI 刷新，不需要像 V1 那样区分 `@Observed` 和 `@ObjectLink`。

## 常见错误

- `@Param` 赋值 → 编译报错。它只读，改值要在父组件做
- `@Event` 不给默认值 → 没传回调时点击崩溃
- V1 和 V2 组件混用 → 状态不会互相传递，表现为「改了没反应」

> 新项目直接上 V2。老项目迁移时，先迁组件再迁数据类，一次只动一层。
