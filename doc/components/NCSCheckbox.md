# NCSCheckbox

简洁的复选框控件，支持主标题标签与辅助说明文字。

## 引入

```tsx
import { NCSCheckbox } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSCheckbox } from '@xinshisoft/ui';

export function CheckboxDemo() {
  const [checked, setChecked] = useState(true);

  return (
    <NCSCheckbox
      label="接收邮件提醒"
      description="仅在有重要更新时发送通知"
      checked={checked}
      onChange={setChecked}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `ReactNode` | `-` | 选项标题文案 |
| `checked` | `boolean` | `false` | 是否选中 |
| `onChange` | `(checked: boolean) => void` | `-` | 选中状态变化回调 |
| `description` | `ReactNode` | `-` | 选项下方说明文案 |
| `disabled` | `boolean` | `false` | 禁用状态 |
| `className` | `string` | `''` | 自定义样式类 |
