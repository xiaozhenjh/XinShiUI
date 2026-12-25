# NCSButton

带弹簧反馈、加载态与多变体的基础按钮控件，继承原生 `button` 属性。

## 引入

```tsx
import { NCSButton } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSButton, NCSArrowIcon } from '@xinshisoft/ui';

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <NCSButton variant="primary">主要按钮</NCSButton>
      <NCSButton variant="secondary">次要按钮</NCSButton>
      <NCSButton variant="outline">线框按钮</NCSButton>
      <NCSButton variant="ghost">幽灵按钮</NCSButton>
      <NCSButton variant="danger">危险操作</NCSButton>
      <NCSButton icon={<NCSArrowIcon direction="right" />}>
        带图标按钮
      </NCSButton>
    </div>
  );
}
```

## 加载与禁用状态

```tsx
<div className="flex gap-3">
  <NCSButton isLoading>提交中</NCSButton>
  <NCSButton disabled>已禁用</NCSButton>
</div>
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost' \| 'outline'` | `'primary'` | 按钮视觉变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸规格 |
| `isLoading` | `boolean` | `false` | 是否显示加载指示器并锁定点击 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `icon` | `ReactNode` | `-` | 前置图标，支持点击触发的 `NCSIcons` |
| `className` | `string` | `''` | 自定义样式类 |
