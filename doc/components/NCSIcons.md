# NCSIcons

响应按钮点击与状态切换的矢量微交互图标集。嵌入 `NCSButton` 或 `NCSIconButton` 内时会自动响应点击，也可通过受控属性或 `triggerKey` 驱动。

## 引入

```tsx
import {
  NCSArrowIcon,
  NCSRefreshIcon,
  NCSSendIcon,
  NCSMenuIcon,
  NCSThemeIcon,
  NCSCopyIcon,
  NCSBellIcon,
  NCSHeartIcon,
  NCSLockIcon,
  NCSTrashIcon,
  NCSChevronIcon,
  NCSSearchIcon,
} from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import {
  NCSButton,
  NCSIconButton,
  NCSArrowIcon,
  NCSRefreshIcon,
  NCSSendIcon,
  NCSMenuIcon,
  NCSThemeIcon,
} from '@xinshisoft/ui';

export function IconsDemo() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <NCSButton icon={<NCSArrowIcon direction="left" />}>返回</NCSButton>
      <NCSButton variant="outline" icon={<NCSRefreshIcon />}>刷新</NCSButton>
      <NCSButton variant="secondary" icon={<NCSSendIcon />}>发送</NCSButton>
      <NCSIconButton onClick={() => setMenuOpen((v) => !v)} tooltip="菜单">
        <NCSMenuIcon isOpen={menuOpen} />
      </NCSIconButton>
      <NCSIconButton onClick={() => setDark((v) => !v)} tooltip="切换主题">
        <NCSThemeIcon isDark={dark} />
      </NCSIconButton>
    </div>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `size` | `number` | `16` | 图标像素尺寸 |
| `triggerKey` | `number` | `-` | 外部递增触发计数（放在 `NCSButton` 内自动触发） |
| `direction` | `'left' \| 'right' \| 'up' \| 'down'` | `'left'` | `NCSArrowIcon` 箭头指向 |
| `spinning` | `boolean` | `false` | `NCSRefreshIcon` 持续旋转模式 |
| `isOpen` | `boolean` | `-` | `NCSMenuIcon` 开关态 |
| `isDark` | `boolean` | `-` | `NCSThemeIcon` 日夜态 |
| `copied` | `boolean` | `-` | `NCSCopyIcon` 复制完成态 |
| `liked` | `boolean` | `-` | `NCSHeartIcon` 点赞态 |
| `locked` | `boolean` | `-` | `NCSLockIcon` 锁定态 |
| `rotated` | `boolean` | `false` | `NCSChevronIcon` 旋转 180 度态 |
