# NCSSpinner

轻量级加载旋转指示器，支持多种尺寸规格与附加文字说明。

## 引入

```tsx
import { NCSSpinner } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSSpinner } from '@xinshisoft/ui';

export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <NCSSpinner size="sm" />
      <NCSSpinner size="md" label="加载中" />
      <NCSSpinner size="lg" />
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 指示器尺寸 |
| `label` | `ReactNode` | `-` | 右侧伴随提示文案 |
| `className` | `string` | `''` | 自定义样式类 |
