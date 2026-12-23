# XinShiUI

基于 React 与 Motion 的现代 UI 组件库。

## 安装

```bash
npm install xinshi-ui motion
```

> 注意：请确保项目中已安装 `react` 与 `react-dom`（>= 18.0.0）。

## 快速上手

```tsx
import React, { useState } from 'react';
import { NCSButton, NCSCard, NCSSelect, NCSIconAnimated } from 'xinshi-ui';

export function Example() {
  const [val, setVal] = useState('1');

  return (
    <NCSCard title="卡片标题">
      <div className="space-y-4">
        <NCSSelect
          label="选项选择"
          value={val}
          onChange={setVal}
          options={[
            { label: '基础模式', value: '1' },
            { label: '进阶模式', value: '2' },
          ]}
        />
        <NCSButton
          variant="primary"
          icon={<NCSIconAnimated name="arrow" />}
        >
          确认提交
        </NCSButton>
      </div>
    </NCSCard>
  );
}
```

## 组件列表

- **Buttons**: `NCSButton`, `NCSIconButton`, `NCSButtonGroup`, `NCSSwitch`, `NCSToolbarAction`
- **Icons**: `NCSIconAnimated`（支持 arrow、send、refresh、menu、lock 等点击动态 SVG 动画）
- **Forms**: `NCSInput`, `NCSSearchBar`, `NCSSelect`, `NCSSlider`, `NCSStepper`
- **Layout**: `NCSCard`, `NCSHeader`, `NCSAccordion`, `NCSAnimatedPanel`
- **Modals & Overlays**: `NCSModal`, `NCSBottomSheet`, `NCSTabs`, `NCSSegmentedControl`
- **Primitives**: `NCSBadge`, `NCSTag`, `NCSProgressBar`, `NCSKbd`
- **Animations**: `NCSAnimations`

## 本地开发

- 启动演示站点：`npm run dev`
- 构建组件库（ESM/CJS 与类型声明）：`npm run build:lib`
- 构建演示站点：`npm run build:site`
- 完整构建：`npm run build`

## 许可证

MIT
