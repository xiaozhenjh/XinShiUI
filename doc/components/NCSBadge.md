# NCSBadge

轻量状态标识徽章，提供多种语义配色与可选圆点指示。

## 引入

```tsx
import { NCSBadge } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSBadge } from '@xinshisoft/ui';

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <NCSBadge variant="default">默认</NCSBadge>
      <NCSBadge variant="primary" dot>进行中</NCSBadge>
      <NCSBadge variant="success" dot>已完成</NCSBadge>
      <NCSBadge variant="warning">待处理</NCSBadge>
      <NCSBadge variant="danger">异常</NCSBadge>
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `variant` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'neutral' \| 'info'` | `'default'` | 语义色系 |
| `size` | `'xs' \| 'sm' \| 'md'` | `'sm'` | 尺寸规格 |
| `dot` | `boolean` | `false` | 是否显示前置状态圆点 |
| `className` | `string` | `''` | 自定义样式类 |
