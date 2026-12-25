# 快速上手

本指南介绍如何在 React + Tailwind CSS 项目中安装并配置 `@xinshisoft/ui`。

## 安装依赖

XinShiUI 使用 `motion` 驱动交互动效，并将 `react` 与 `react-dom` 作为同级依赖（Peer Dependencies）。

```bash
npm install @xinshisoft/ui motion
```

请确保项目中的 React 版本满足 `^18.0.0 || ^19.0.0`。

## 配置样式

XinShiUI 组件基于 Tailwind CSS 工具类编写。如果你使用的是 Tailwind CSS v4，请在全局样式文件（例如 `src/index.css`）中引入 Tailwind 并开启基于 `.dark` 类名的深色模式变体：

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

如果你的应用需要自动扫描 `node_modules/@xinshisoft/ui` 中的类名（在部分构建配置下），可在 CSS 中添加：

```css
@source "../node_modules/@xinshisoft/ui/dist";
```

## 第一个示例

从 `@xinshisoft/ui` 按需导入组件即可使用：

```tsx
import { useState } from 'react';
import { NCSButton, NCSCard, NCSInput, NCSSelect } from '@xinshisoft/ui';

export function ProfileCard() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('editor');

  return (
    <NCSCard
      title="基础资料"
      footer={
        <div className="flex justify-end">
          <NCSButton onClick={() => console.log({ name, role })}>
            保存
          </NCSButton>
        </div>
      }
    >
      <div className="space-y-4">
        <NCSInput
          label="用户名"
          placeholder="请输入名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <NCSSelect
          label="角色"
          value={role}
          onChange={setRole}
          options={[
            { value: 'admin', label: '管理员', description: '完整配置权限' },
            { value: 'editor', label: '编辑者', description: '内容编辑与发布' },
          ]}
        />
      </div>
    </NCSCard>
  );
}
```

## 导出产物说明

安装包提供标准 ESM、CommonJS 与完整 TypeScript 类型声明：

- ESM 入口：`dist/index.js`
- CommonJS 入口：`dist/index.cjs`
- 类型声明：`dist/index.d.ts`

## 相关文档

- [组件索引](./components/index.md)
- [动效与矢量图标](./motion.md)
