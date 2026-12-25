# NCSConfirmDialog

面向危险操作或二次确认场景的快捷确认弹窗，基于 `NCSModal` 封装。

## 引入

```tsx
import { NCSConfirmDialog } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSConfirmDialog, NCSButton } from '@xinshisoft/ui';

export function ConfirmDialogDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <NCSButton variant="danger" onClick={() => setIsOpen(true)}>
        删除项目
      </NCSButton>
      <NCSConfirmDialog
        isOpen={isOpen}
        title="删除此项目"
        description="删除后数据将无法恢复，请确认是否继续操作。"
        variant="danger"
        confirmText="确认删除"
        cancelText="取消"
        onConfirm={() => setIsOpen(false)}
        onCancel={() => setIsOpen(false)}
      />
    </>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | `-` | 显隐状态 |
| `title` | `string` | `-` | 确认标题 |
| `description` | `ReactNode` | `-` | 说明文案 |
| `onConfirm` | `() => void` | `-` | 点击确认按钮回调 |
| `onCancel` | `() => void` | `-` | 点击取消或遮罩关闭回调 |
| `variant` | `'danger' \| 'primary'` | `'danger'` | 确认按钮样式变体 |
| `confirmText` | `string` | `'确认'` | 确认按钮文案 |
| `cancelText` | `string` | `'取消'` | 取消按钮文案 |
| `isLoading` | `boolean` | `false` | 确认按钮加载状态 |
