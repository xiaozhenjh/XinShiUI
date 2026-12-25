# NCSHeader

支持返回按钮、居中对齐与右侧操作区的页面或区块标题栏。

## 引入

```tsx
import { NCSHeader } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSHeader, NCSButton } from '@xinshisoft/ui';

export function HeaderDemo() {
  return (
    <NCSHeader
      title="账户设置"
      onBack={() => window.history.back()}
      actions={<NCSButton size="sm">保存</NCSButton>}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | `-` | 主标题 |
| `subtitle` | `ReactNode` | `-` | 副标题 |
| `onBack` | `() => void` | `-` | 返回按钮点击回调，传入后渲染返回图标按钮 |
| `center` | `boolean` | `false` | 是否居中展示 |
| `actions` | `ReactNode` | `-` | 右侧操作区（居中模式下不展示） |
| `className` | `string` | `''` | 自定义样式类 |
