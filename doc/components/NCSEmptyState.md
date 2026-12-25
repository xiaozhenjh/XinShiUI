# NCSEmptyState

用于无数据列表、搜索无结果或初始引导状态的空状态占位视图。

## 引入

```tsx
import { NCSEmptyState } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSEmptyState, NCSButton, NCSSearchIcon } from '@xinshisoft/ui';

export function EmptyStateDemo() {
  return (
    <NCSEmptyState
      title="暂无记录"
      description="点击下方按钮创建第一条数据。"
      icon={<NCSSearchIcon size={20} />}
      action={<NCSButton size="sm">新建记录</NCSButton>}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | `-` | 空状态主标题 |
| `description` | `ReactNode` | `-` | 引导说明文字 |
| `icon` | `ReactNode` | `-` | 顶部居中图标 |
| `action` | `ReactNode` | `-` | 底部引导操作区 |
| `className` | `string` | `''` | 自定义容器样式类 |
