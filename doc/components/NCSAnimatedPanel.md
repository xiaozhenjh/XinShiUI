# NCSAnimatedPanel

基于 Motion `AnimatePresence` 与 `layout` 的条件显隐动画面板，适用于平滑展开或切换局部容器。

## 引入

```tsx
import { NCSAnimatedPanel } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSAnimatedPanel, NCSButton } from '@xinshisoft/ui';

export function PanelDemo() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <NCSButton size="sm" variant="outline" onClick={() => setIsOpen((v) => !v)}>
        {isOpen ? '收起' : '展开'}
      </NCSButton>
      <NCSAnimatedPanel isOpen={isOpen}>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-neutral-800">
          展开面板内容区域
        </div>
      </NCSAnimatedPanel>
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | `-` | 控制内容挂载与离场动画 |
| `children` | `ReactNode` | `-` | 面板内容 |
| `className` | `string` | `''` | 自定义容器样式类 |
| `onPointerDown` | `(e: React.PointerEvent) => void` | `-` | 指针按下事件回调 |
