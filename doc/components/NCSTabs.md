# NCSTabs

支持键盘左右方向键切换、触控横向滑动手势与双向动画过渡的多页签容器。

## 引入

```tsx
import { NCSTabs } from '@xinshisoft/ui';
```

## 基础用法

```tsx
import { useState } from 'react';
import { NCSTabs } from '@xinshisoft/ui';

export function TabsDemo() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <NCSTabs
      activeTab={activeTab}
      onChange={setActiveTab}
      tabs={[
        { id: 'general', label: '常规', content: <div className="p-4">常规设置内容</div> },
        { id: 'rules', label: '偏好', content: <div className="p-4">偏好设置内容</div> },
        { id: 'logs', label: '记录', content: <div className="p-4">操作记录明细</div> },
      ]}
    />
  );
}
```

## 属性说明

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| `tabs` | `NCSTab[]` | `-` | 页签配置数组，每项含 `id`、`label`、`content` 与可选 `badge`、`disabled` |
| `activeTab` | `string` | `-` | 当前激活页签 ID |
| `onChange` | `(id: string) => void` | `-` | 切换页签回调 |
| `compact` | `boolean` | `false` | 紧凑页签头尺寸 |
| `headerContent` | `ReactNode` | `-` | 紧随页签栏之后的扩展区域 |
| `subHeader` | `ReactNode` | `-` | 页签栏下方的二级头区域 |
| `className` | `string` | `''` | 自定义样式类 |
