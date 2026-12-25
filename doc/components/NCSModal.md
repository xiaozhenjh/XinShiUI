# NCSModal

支持 Esc 键关闭、遮罩点击关闭与移动端全屏自适应的模态对话框。

## 引入

```tsx
import { NCSModal } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSModal, NCSHeader, NCSButton } from '@xinshisoft/ui';

export function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <NCSButton onClick={() => setIsOpen(true)}>打开弹窗</NCSButton>
      <NCSModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        fullScreenOnMobile={false}
        className="p-6 max-w-md w-full"
      >
        <NCSHeader title="新建项目" />
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
          点击遮罩层或按下 Esc 键可关闭当前模态窗口。
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <NCSButton variant="secondary" onClick={() => setIsOpen(false)}>取消</NCSButton>
          <NCSButton onClick={() => setIsOpen(false)}>确定</NCSButton>
        </div>
      </NCSModal>
    </>
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | `-` | 控制弹窗是否展示 |
| `onClose` | `() => void` | `-` | 点击遮罩或触发关闭时的回调 |
| `fullScreenOnMobile` | `boolean` | `true` | 小屏幕设备下是否全屏展开 |
| `closeOnEsc` | `boolean` | `true` | 是否允许按 Esc 键关闭 |
| `className` | `string` | `''` | 弹窗面板样式类 |
| `overlayClassName` | `string` | `''` | 遮罩层样式类 |
