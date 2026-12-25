# NCSSlider

带等宽数值显示的连续区间滑动条，支持自定义步长、单位后缀与格式化函数。

## 引入

```tsx
import { NCSSlider } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSSlider } from '@xinshisoft/ui';

export function SliderDemo() {
  const [value, setValue] = useState(72);

  return (
    <NCSSlider
      label="音量大小"
      value={value}
      min={0}
      max={100}
      step={1}
      unit="%"
      onChange={setValue}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `value` | `number` | `-` | 当前数值 |
| `onChange` | `(value: number) => void` | `-` | 数值改变回调 |
| `label` | `ReactNode` | `-` | 滑动条标签 |
| `description` | `ReactNode` | `-` | 辅助说明 |
| `min` | `number` | `0` | 最小值 |
| `max` | `number` | `100` | 最大值 |
| `step` | `number` | `1` | 步进值 |
| `unit` | `string \| ((val: number) => string)` | `-` | 数值单位后缀 |
| `formatValue` | `(val: number) => string` | `-` | 自定义数值显示格式 |
| `disabled` | `boolean` | `false` | 禁用状态 |
