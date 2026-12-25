# NCSProgressBar

多动效进度条，支持平滑过渡、弹簧填充、流光脉冲、动态斜纹、分段步进与不定长加载动画。

## 引入

```tsx
import { NCSProgressBar } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { NCSProgressBar } from '@xinshisoft/ui';

export function ProgressDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <NCSProgressBar
        label="文件上传进度"
        value={68}
        animation="spring"
        striped
        showPercentage
      />
      <NCSProgressBar
        label="分段安装"
        value={60}
        variant="warning"
        animation="stepped"
        steps={5}
        showPercentage
      />
      <NCSProgressBar label="正在准备" value={0} indeterminate />
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `value` | `number` | `-` | 当前进度数值 |
| `max` | `number` | `100` | 进度最大值 |
| `label` | `ReactNode` | `-` | 进度标签 |
| `showPercentage` | `boolean` | `false` | 是否显示百分比数字 |
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | 色彩变体 |
| `animation` | `'smooth' \| 'spring' \| 'pulse' \| 'stepped'` | `'smooth'` | 填充与高亮动画模式 |
| `striped` | `boolean` | `false` | 叠加流动斜纹动画 |
| `indeterminate` | `boolean` | `false` | 不定长往返加载动画 |
| `steps` | `number` | `5` | `stepped` 模式下的分段数量 |
