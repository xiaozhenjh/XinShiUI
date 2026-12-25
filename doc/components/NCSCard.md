# NCSCard

带入场动效、可选页眉、页眉操作区与页脚的结构化卡片容器。

## 引入

```tsx
import { NCSCard } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSCard, NCSButton } from '@xinshisoft/ui';

export function CardDemo() {
  return (
    <NCSCard
      title="基础资料"
      headerAction={<NCSButton size="sm" variant="ghost">编辑</NCSButton>}
      footer={
        <div className="flex justify-end gap-2">
          <NCSButton size="sm" variant="secondary">重置</NCSButton>
          <NCSButton size="sm">保存</NCSButton>
        </div>
      }
    >
      <p className="text-sm text-slate-600 dark:text-slate-300">
        卡片主体内容区，支持任意组合布局。
      </p>
    </NCSCard>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `title` | `ReactNode` | `-` | 卡片标题 |
| `subtitle` | `ReactNode` | `-` | 标题副文 |
| `headerAction` | `ReactNode` | `-` | 页眉右侧操作节点 |
| `footer` | `ReactNode` | `-` | 卡片底部区域 |
| `onClick` | `() => void` | `-` | 整卡点击回调，传入后自动增加悬浮边框反馈 |
| `className` | `string` | `''` | 自定义容器样式类 |
