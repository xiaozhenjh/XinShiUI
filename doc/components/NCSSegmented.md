# NCSSegmented

多选项分段控制器，适合视图切换、模式选择与紧凑参数面板。

## 引入

```tsx
import { NCSSegmented } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSSegmented } from '@xinshisoft/ui';

export function SegmentedDemo() {
  const [mode, setMode] = useState('auto');

  return (
    <NCSSegmented
      label="视图模式"
      value={mode}
      onChange={setMode}
      options={[
        { value: 'auto', label: '自动' },
        { value: 'list', label: '列表' },
        { value: 'grid', label: '网格' },
      ]}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `options` | `NCSSegmentedOption<T>[]` | `-` | 选项列表，每项含 `value`、`label` 与可选 `badge`、`disabled` |
| `value` | `T` | `-` | 当前选中值 |
| `onChange` | `(value: T) => void` | `-` | 选项切换回调 |
| `label` | `ReactNode` | `-` | 标题标签 |
| `description` | `ReactNode` | `-` | 辅助描述 |
| `compact` | `boolean` | `false` | 紧凑尺寸模式 |
| `disabled` | `boolean` | `false` | 禁用状态 |
