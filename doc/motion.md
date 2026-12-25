# 动效与矢量图标

XinShiUI 内置 `NCSAnimations` 物理动效预设与一组支持点击及状态切换触发的 SVG 图标组件。

## 按钮联动触发机制

`NCSButton` 与 `NCSIconButton` 在点击时会自动通过内部的 `NCSIconTriggerProvider` 递增触发计数。将图标直接传入 `NCSButton` 的 `icon` 属性或作为 `NCSIconButton` 的子元素，即可在每次点击时自动播放动画，无需手动绑定状态。

```tsx
import { NCSButton, NCSArrowIcon, NCSRefreshIcon, NCSSendIcon } from '@xinshisoft/ui';

export function ActionToolbar() {
  return (
    <div className="flex flex-wrap gap-3">
      <NCSButton icon={<NCSArrowIcon direction="left" />}>返回</NCSButton>
      <NCSButton variant="outline" icon={<NCSRefreshIcon />}>刷新</NCSButton>
      <NCSButton variant="secondary" icon={<NCSSendIcon />}>发送</NCSButton>
    </div>
  );
}
```

你也可以直接为图标传入受控属性（如 `isOpen`、`isDark`、`copied`、`liked`、`locked`）或自定义 `triggerKey`：

```tsx
import { useState } from 'react';
import { NCSIconButton, NCSMenuIcon, NCSThemeIcon } from '@xinshisoft/ui';

export function HeaderActions() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <NCSIconButton onClick={() => setOpen((v) => !v)} tooltip="菜单">
        <NCSMenuIcon isOpen={open} />
      </NCSIconButton>
      <NCSIconButton onClick={() => setDark((v) => !v)} tooltip="切换主题">
        <NCSThemeIcon isDark={dark} />
      </NCSIconButton>
    </div>
  );
}
```

## 内置 SVG 图标清单

| 组件名 | 触发方式 | 动画表现 |
| :--- | :--- | :--- |
| `NCSArrowIcon` | 点击 / `triggerKey` | 沿箭头指向飞出并从反方向滑入归位 |
| `NCSRefreshIcon` | 点击 / `spinning` | 顺时针旋转 360 度或持续旋转 |
| `NCSSendIcon` | 点击 / `triggerKey` | 纸飞机向右上方飞出并从左下角滑回 |
| `NCSBellIcon` | 点击 / `triggerKey` | 顶部悬挂轴摇摆晃动 |
| `NCSTrashIcon` | 点击 / `triggerKey` | 桶盖以左侧为支点向上掀开再闭合 |
| `NCSSearchIcon` | 点击 / `triggerKey` | 放大镜轻微缩放并摆动 |
| `NCSMenuIcon` | `isOpen` 布尔态 | 三横线旋转聚拢为叉形关闭图标 |
| `NCSThemeIcon` | `isDark` 布尔态 | 太阳落入地平线同时弯月与星点升起 |
| `NCSCopyIcon` | `copied` 布尔态 | 复制图标平滑切换为勾选路径绘制 |
| `NCSHeartIcon` | `liked` 布尔态 | 心形弹性缩放并绽放放射线 |
| `NCSLockIcon` | `locked` 布尔态 | 锁梁绕左侧立柱开启或锁合 |
| `NCSChevronIcon` | `rotated` 布尔态 | 弹簧曲线平滑旋转 180 度 |

## 物理曲线预设

`NCSAnimations` 提供可直接用于 `motion.div` 的变体对象，常用预设如下：

```tsx
import { motion } from 'motion/react';
import { NCSAnimations } from '@xinshisoft/ui';

export function FadeSection() {
  return (
    <motion.div
      variants={NCSAnimations.slideUpItem}
      initial="hidden"
      animate="show"
    >
      内容区域
    </motion.div>
  );
}
```

常用预设键名：

- `slideUpItem`、`slideRightItem`、`slideDownItem`：带位移与弹簧阻尼的列表项入场
- `scaleItem`、`popIn`、`elasticSnap`：轻量缩放与强调弹出
- `panel`、`modalOverlay`、`modalContent`：面板与模态框显隐动画
- `fade`、`blurFade`、`toastSlide`：透明度与提示条滑入动画
- `staggerContainer`、`fastStaggerContainer`：子元素交错编排容器
