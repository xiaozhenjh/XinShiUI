# XinShiUI

基于 React 与 Motion 的现代 UI 组件库。

## 安装

```bash
npm install @xinshisoft/ui motion
```

> 请确保项目中已安装 `react` 与 `react-dom`（>= 18.0.0）。

## 快速上手

```tsx
import React, { useState } from 'react';
import { NCSButton, NCSCard, NCSSelect, NCSArrowIcon } from '@xinshisoft/ui';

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
          icon={<NCSArrowIcon direction="right" />}
        >
          确认提交
        </NCSButton>
      </div>
    </NCSCard>
  );
}
```

## 文档

所有文档均以 Markdown 源文件维护在 `doc/` 目录中：

- 阅读版文档页面：`/doc/...`
- 原始 Markdown 源码：`/doc/...md`
- 详细索引见 [doc/index.md](./doc/index.md)

## 本地开发

- 启动演示与文档站点：`npm run dev`
- 构建组件库（ESM/CJS 与类型声明）：`npm run build:lib`
- 构建演示与文档站点：`npm run build:site`
- 完整构建：`npm run build`

## 许可证

MIT
