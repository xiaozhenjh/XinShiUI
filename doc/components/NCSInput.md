# NCSInput

支持标签、辅助说明、前后置图标与错误状态提示的单行文本输入框，兼容原生 `input` 属性。

## 引入

```tsx
import { NCSInput } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSInput, NCSSearchIcon } from '@xinshisoft/ui';

export function InputDemo() {
  const [email, setEmail] = useState('');

  return (
    <div className="space-y-4 max-w-sm">
      <NCSInput
        label="电子邮箱"
        placeholder="name@example.com"
        description="用于接收系统通知"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        leftIcon={<NCSSearchIcon size={15} />}
      />
    </div>
  );
}
```

## 错误校验状态

```tsx
<NCSInput
  label="用户名"
  value="a"
  error="用户名长度不能少于 3 个字符"
  onChange={() => {}}
/>
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `label` | `string` | `-` | 字段标题标签 |
| `description` | `string` | `-` | 字段辅助说明文案 |
| `error` | `string` | `-` | 错误提示文案，传入时边框转为告警色 |
| `leftIcon` | `ReactNode` | `-` | 输入框左侧前置图标 |
| `rightIcon` | `ReactNode` | `-` | 输入框右侧后置图标 |
| `placeholder` | `string` | `-` | 占位提示文字 |
| `disabled` | `boolean` | `false` | 禁用状态 |
