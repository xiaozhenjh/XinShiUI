# NCSAccordion

支持受控与非受控模式、带平滑高度展开动画的折叠面板。

## 引入

```tsx
import { NCSAccordion } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSAccordion } from '@xinshisoft/ui';

export function AccordionDemo() {
  return (
    <NCSAccordion title="常见问题说明" defaultExpanded>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        支持点击标题栏展开或收起详细内容，也可传入 isExpanded 与 onToggle 作为受控组件使用。
      </p>
    </NCSAccordion>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | `-` | 折叠栏标题 |
| `subtitle` | `ReactNode` | `-` | 标题下方补充文本 |
| `defaultExpanded` | `boolean` | `false` | 非受控模式下初始是否展开 |
| `isExpanded` | `boolean` | `-` | 受控展开状态 |
| `onToggle` | `(expanded: boolean) => void` | `-` | 展开状态变更回调 |
| `badge` | `ReactNode` | `-` | 标题右侧附加标记 |
| `className` | `string` | `''` | 自定义样式类 |
