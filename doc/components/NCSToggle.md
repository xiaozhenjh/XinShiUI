# NCSToggle

支持点击与横向拖拽切换的弹簧开关控件，同时导出别名 `NCSSwitch`。

## 引入

```tsx
import { NCSToggle } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSToggle } from '@xinshisoft/ui';

export function ToggleDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <NCSToggle
      label="自动保存"
      description="编辑内容后立即写入本地记录"
      enabled={enabled}
      onChange={setEnabled}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | `-` | 开关主标签 |
| `enabled` | `boolean` | `false` | 当前开启状态 |
| `onChange` | `(enabled: boolean) => void` | `-` | 状态切换回调 |
| `description` | `ReactNode` | `-` | 辅助描述文案 |
| `size` | `'sm' \| 'md'` | `'md'` | 开关尺寸 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `className` | `string` | `''` | 自定义样式类 |
