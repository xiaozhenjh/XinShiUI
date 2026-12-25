# NCSIconButton

用于工具栏与紧凑操作区的纯图标按钮，支持全圆角或圆角矩形外观，并可自动触发子级动态图标动画。

## 引入

```tsx
import { NCSIconButton } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSIconButton, NCSRefreshIcon, NCSTrashIcon } from '@xinshisoft/ui';

export function IconButtonDemo() {
  return (
    <div className="flex items-center gap-2">
      <NCSIconButton variant="primary" tooltip="刷新数据">
        <NCSRefreshIcon size={16} />
      </NCSIconButton>
      <NCSIconButton variant="secondary" rounded={false} tooltip="方形按钮">
        <NCSRefreshIcon size={16} />
      </NCSIconButton>
      <NCSIconButton variant="danger" tooltip="删除">
        <NCSTrashIcon size={16} />
      </NCSIconButton>
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `variant` | `'default' \| 'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'default'` | 按钮配色变体 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸规格 |
| `rounded` | `boolean` | `true` | `true` 为圆形，`false` 为圆角矩形 |
| `tooltip` | `string` | `-` | 原生 `title` 悬浮提示 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `className` | `string` | `''` | 自定义样式类 |
