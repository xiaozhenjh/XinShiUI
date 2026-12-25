# NCSDivider

水平或垂直分隔线，支持在水平方向居中嵌入分组文字标签。

## 引入

```tsx
import { NCSDivider } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSDivider } from '@xinshisoft/ui';

export function DividerDemo() {
  return (
    <div className="space-y-4">
      <NCSDivider />
      <NCSDivider label="其他选项" />
      <div className="flex items-center text-xs">
        <span>选项一</span>
        <NCSDivider orientation="vertical" />
        <span>选项二</span>
      </div>
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | `-` | 水平模式下居中显示的分组文案 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 分隔线方向 |
| `className` | `string` | `''` | 自定义样式类 |
