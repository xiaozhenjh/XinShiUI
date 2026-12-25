# NCSSelect

自定义动画下拉选择器，支持选项搜索过滤、键盘上下键与回车选择、快速清除按钮以及选项描述。

## 引入

```tsx
import { NCSSelect } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSSelect } from '@xinshisoft/ui';

export function SelectDemo() {
  const [lang, setLang] = useState('zh-CN');

  return (
    <NCSSelect
      label="界面语言"
      value={lang}
      searchable
      clearable
      onChange={setLang}
      options={[
        { value: 'zh-CN', label: '简体中文', description: 'China Mainland' },
        { value: 'en-US', label: 'English', description: 'United States' },
        { value: 'ja-JP', label: '日本語', description: 'Japan' },
        { value: 'fr-FR', label: 'Français', description: '暂不可用', disabled: true },
      ]}
    />
  );
}
```

## 键盘交互

- `Enter` / `Space` / `ArrowDown` / `ArrowUp`：展开下拉列表并移动高亮项
- `Enter`：确认选中当前高亮项
- `Escape`：关闭下拉列表

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `options` | `NCSSelectOption<T>[]` | `-` | 选项数组，支持 `description` 与 `disabled` |
| `value` | `T` | `-` | 当前选中值 |
| `onChange` | `(value: T) => void` | `-` | 值变化回调 |
| `label` | `ReactNode` | `-` | 字段标签 |
| `description` | `ReactNode` | `-` | 辅助说明 |
| `placeholder` | `string` | `'请选择'` | 未选择时的占位文本 |
| `searchable` | `boolean` | `false` | 开启下拉搜索输入框 |
| `clearable` | `boolean` | `false` | 显示快速清除按钮 |
| `disabled` | `boolean` | `false` | 禁用状态 |
