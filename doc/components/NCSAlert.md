# NCSAlert

带语义图标与可关闭按钮的提示横幅，用于信息通知、成功反馈、警告或错误提示。

## 引入

```tsx
import { NCSAlert } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSAlert } from '@xinshisoft/ui';

export function AlertDemo() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <NCSAlert
      variant="info"
      title="系统通知"
      onClose={() => setVisible(false)}
    >
      您的个人资料已更新，将在下次登录时同步生效。
    </NCSAlert>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | 提示类型 |
| `title` | `ReactNode` | `-` | 顶部小标题 |
| `onClose` | `() => void` | `-` | 关闭按钮回调，传入后显示关闭按钮 |
| `className` | `string` | `''` | 自定义样式类 |
