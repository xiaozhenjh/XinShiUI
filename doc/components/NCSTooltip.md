# NCSTooltip

悬浮或键盘聚焦触发的四角方位气泡提示。

## 引入

```tsx
import { NCSTooltip } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSTooltip, NCSButton } from '@xinshisoft/ui';

export function TooltipDemo() {
  return (
    <NCSTooltip content="复制文本内容" position="top">
      <NCSButton variant="outline">悬停查看</NCSButton>
    </NCSTooltip>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `content` | `ReactNode` | `-` | 提示内容 |
| `position` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 气泡出现方位 |
| `children` | `ReactNode` | `-` | 触发气泡的子元素 |
| `className` | `string` | `''` | 自定义气泡样式类 |
