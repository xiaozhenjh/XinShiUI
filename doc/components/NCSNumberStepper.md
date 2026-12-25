# NCSNumberStepper

带加减操作按钮与上下限边界控制的数值步进器。

## 引入

```tsx
import { NCSNumberStepper } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSNumberStepper } from '@xinshisoft/ui';

export function StepperDemo() {
  const [count, setCount] = useState(4);

  return (
    <NCSNumberStepper
      label="购买数量"
      value={count}
      min={1}
      max={16}
      step={1}
      onChange={setCount}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `value` | `number` | `0` | 当前数值 |
| `onChange` | `(value: number) => void` | `-` | 数值更新回调 |
| `label` | `ReactNode` | `-` | 字段标签 |
| `description` | `ReactNode` | `-` | 右侧辅助说明 |
| `min` | `number` | `-Infinity` | 允许的最小值 |
| `max` | `number` | `Infinity` | 允许的最大值 |
| `step` | `number` | `1` | 每次增减的步长 |
| `disabled` | `boolean` | `false` | 禁用状态 |
