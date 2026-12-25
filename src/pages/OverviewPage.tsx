import React, { useState } from 'react';
import {
  NCSArrowIcon,
  NCSBadge,
  NCSButton,
  NCSCard,
  NCSDivider,
  NCSProgressBar,
  NCSRefreshIcon,
  NCSSegmented,
  NCSSendIcon,
  NCSSlider,
  NCSToggle,
} from '@ncs-ui';
import { AppPage } from '../components/TopNav';
import { CodeBlock } from '../components/CodeBlock';

interface OverviewPageProps {
  onNavigate: (page: AppPage) => void;
  onOpenDoc: (path: string) => void;
}

const QUICK_START_CODE = `import { useState } from 'react';
import { NCSButton, NCSCard, NCSInput } from '@xinshisoft/ui';

export function ProfileCard() {
  const [name, setName] = useState('');

  return (
    <NCSCard title="基础资料">
      <div className="space-y-4">
        <NCSInput
          label="用户名"
          placeholder="请输入名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <NCSButton>保存</NCSButton>
      </div>
    </NCSCard>
  );
}`;

export const OverviewPage: React.FC<OverviewPageProps> = ({ onNavigate, onOpenDoc }) => {
  const [mode, setMode] = useState('standard');
  const [notify, setNotify] = useState(true);
  const [volume, setVolume] = useState(72);
  const [saving, setSaving] = useState(false);

  const handleApply = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-16">
      {/* Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
              XinShiUI
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              轻量 React 组件与动效库，提供一致的基础控件、表单输入、布局容器与微交互体验。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <NCSButton
              onClick={() => onNavigate('components')}
              icon={<NCSArrowIcon direction="right" size={16} />}
              className="whitespace-nowrap shrink-0"
            >
              浏览组件
            </NCSButton>
            <NCSButton
              variant="outline"
              onClick={() => onOpenDoc('/doc')}
              className="whitespace-nowrap shrink-0"
            >
              阅读文档
            </NCSButton>
            <NCSButton
              variant="ghost"
              onClick={() => onNavigate('playground')}
              icon={<NCSSendIcon size={15} />}
              className="whitespace-nowrap shrink-0"
            >
              演练场
            </NCSButton>
          </div>
        </div>

        <div className="lg:col-span-6 flex">
          <NCSCard
            title="偏好设置"
            className="w-full flex flex-col justify-between"
            headerAction={
              <NCSBadge variant={notify ? 'success' : 'default'} dot>
                {notify ? '已开启' : '已静音'}
              </NCSBadge>
            }
            footer={
              <div className="flex items-center justify-end gap-2">
                <NCSButton
                  size="sm"
                  variant="ghost"
                  icon={<NCSRefreshIcon size={14} />}
                  onClick={() => {
                    setMode('standard');
                    setNotify(true);
                    setVolume(72);
                  }}
                  className="whitespace-nowrap shrink-0"
                >
                  重置
                </NCSButton>
                <NCSButton
                  size="sm"
                  isLoading={saving}
                  onClick={handleApply}
                  className="whitespace-nowrap shrink-0"
                >
                  保存
                </NCSButton>
              </div>
            }
          >
            <div className="space-y-4">
              <NCSSegmented
                label="显示密度"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'compact', label: '紧凑' },
                  { value: 'standard', label: '标准' },
                  { value: 'relaxed', label: '宽松' },
                ]}
              />
              <NCSToggle
                label="桌面消息提醒"
                enabled={notify}
                onChange={setNotify}
              />
              <NCSSlider
                label="提示音量"
                value={volume}
                min={0}
                max={100}
                unit="%"
                onChange={setVolume}
              />
              <NCSProgressBar
                label="存储空间"
                value={volume}
                animation="spring"
                striped
                showPercentage
                variant={volume > 85 ? 'warning' : 'primary'}
              />
            </div>
          </NCSCard>
        </div>
      </section>

      <NCSDivider />

      {/* Architecture & Quick Start */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            模块构成
          </h2>
          <div className="space-y-4">
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                控件与表单
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                包含按钮、输入框、开关、复选框、滑块、步进器、分段控制器与自定义选择器，支持键盘导航与搜索过滤。
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                容器与浮层
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                提供卡片、标题栏、折叠面板、标签页、模态框与确认弹窗，适配桌面与移动端交互。
              </p>
            </div>
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                点击式 SVG 动效
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                内置多款响应点击与状态变化的 SVG 图标与进度条动画，与按钮组件无缝联动。
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            快速上手
          </h2>
          <CodeBlock code={QUICK_START_CODE} title="ProfileCard.tsx" />
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span>MIT License · XinShiUI</span>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('components')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            组件
          </button>
          <button
            type="button"
            onClick={() => onOpenDoc('/doc')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            文档
          </button>
          <button
            type="button"
            onClick={() => onNavigate('playground')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            演练场
          </button>
          <button
            type="button"
            onClick={() => onNavigate('motion')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            动效
          </button>
        </div>
      </footer>
    </div>
  );
};
