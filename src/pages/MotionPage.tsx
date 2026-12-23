import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  NCSAnimations,
  NCSAnimatedPanel,
  NCSArrowIcon,
  NCSBellIcon,
  NCSButton,
  NCSChevronIcon,
  NCSCopyIcon,
  NCSDivider,
  NCSHeartIcon,
  NCSIconButton,
  NCSLockIcon,
  NCSMenuIcon,
  NCSProgressBar,
  NCSRefreshIcon,
  NCSSearchIcon,
  NCSSendIcon,
  NCSSlider,
  NCSThemeIcon,
  NCSTrashIcon,
} from '@ncs-ui';
import { CodeBlock } from '../components/CodeBlock';

interface MotionItem {
  key: keyof typeof NCSAnimations;
  label: string;
  isStagger?: boolean;
}

const MOTION_ITEMS: MotionItem[] = [
  { key: 'slideUpItem', label: 'slideUpItem' },
  { key: 'slideRightItem', label: 'slideRightItem' },
  { key: 'slideDownItem', label: 'slideDownItem' },
  { key: 'scaleItem', label: 'scaleItem' },
  { key: 'popIn', label: 'popIn' },
  { key: 'panel', label: 'panel' },
  { key: 'modalContent', label: 'modalContent' },
  { key: 'fade', label: 'fade' },
  { key: 'blurFade', label: 'blurFade' },
  { key: 'elasticSnap', label: 'elasticSnap' },
  { key: 'toastSlide', label: 'toastSlide' },
  { key: 'staggerContainer', label: 'staggerContainer', isStagger: true },
];

export const MotionPage: React.FC = () => {
  // Interactive SVG icon states
  const [menuOpen, setMenuOpen] = useState(false);
  const [sunMoonDark, setSunMoonDark] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [locked, setLocked] = useState(true);
  const [chevronOpen, setChevronOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);

  // Progress bar states
  const [progressVal, setProgressVal] = useState(64);

  // Motion presets states
  const [replayTokens, setReplayTokens] = useState<Record<string, number>>({});
  const [selectedKey, setSelectedKey] = useState<keyof typeof NCSAnimations>('slideUpItem');
  const [panelOpen, setPanelOpen] = useState(true);

  const triggerReplay = (key: string) => {
    setReplayTokens((prev) => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
  };

  const replayAll = () => {
    const next: Record<string, number> = {};
    MOTION_ITEMS.forEach((item) => {
      next[item.key] = (replayTokens[item.key] || 0) + 1;
    });
    setReplayTokens(next);
  };

  const handleCopyDemo = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const selectedConfig = JSON.stringify(NCSAnimations[selectedKey], null, 2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Section 1: Click-triggered SVG Button Animations */}
      <section className="space-y-5">
        <div className="pb-4 border-b border-slate-200 dark:border-neutral-800">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            按钮与 SVG 微交互
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            点击下方按钮或图标触发矢量路径、弹簧位移与状态形变动画。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <div className="flex items-center gap-1.5">
              <NCSIconButton variant="secondary" onClick={() => {}} tooltip="向左">
                <NCSArrowIcon direction="left" size={16} />
              </NCSIconButton>
              <NCSIconButton variant="secondary" onClick={() => {}} tooltip="向上">
                <NCSArrowIcon direction="up" size={16} />
              </NCSIconButton>
              <NCSIconButton variant="secondary" onClick={() => {}} tooltip="向下">
                <NCSArrowIcon direction="down" size={16} />
              </NCSIconButton>
              <NCSIconButton variant="secondary" onClick={() => {}} tooltip="向右">
                <NCSArrowIcon direction="right" size={16} />
              </NCSIconButton>
            </div>
            <span className="font-mono text-xs text-slate-400">NCSArrowIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <div className="flex items-center gap-2">
              <NCSButton
                size="sm"
                variant="outline"
                icon={<NCSRefreshIcon size={15} spinning={spinning} />}
                onClick={() => {}}
                className="whitespace-nowrap shrink-0"
              >
                刷新
              </NCSButton>
              <NCSButton
                size="sm"
                variant="ghost"
                onClick={() => setSpinning((v) => !v)}
                className="whitespace-nowrap shrink-0"
              >
                {spinning ? '停止' : '持续'}
              </NCSButton>
            </div>
            <span className="font-mono text-xs text-slate-400">NCSRefreshIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <NCSButton
              size="sm"
              variant="secondary"
              onClick={() => setMenuOpen((v) => !v)}
              icon={<NCSMenuIcon isOpen={menuOpen} size={15} />}
              className="whitespace-nowrap shrink-0"
            >
              {menuOpen ? '关闭' : '菜单'}
            </NCSButton>
            <span className="font-mono text-xs text-slate-400">NCSMenuIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <NCSButton
              size="sm"
              variant="outline"
              onClick={() => setSunMoonDark((v) => !v)}
              icon={<NCSThemeIcon isDark={sunMoonDark} size={16} />}
              className="whitespace-nowrap shrink-0"
            >
              {sunMoonDark ? '月升' : '日出'}
            </NCSButton>
            <span className="font-mono text-xs text-slate-400">NCSThemeIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <NCSButton
              size="sm"
              variant="outline"
              onClick={handleCopyDemo}
              icon={<NCSCopyIcon copied={copied} size={15} />}
              className="whitespace-nowrap shrink-0"
            >
              {copied ? '已复制' : '复制'}
            </NCSButton>
            <span className="font-mono text-xs text-slate-400">NCSCopyIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <NCSButton
              size="sm"
              variant="secondary"
              icon={<NCSSendIcon size={15} />}
              className="whitespace-nowrap shrink-0"
            >
              发送
            </NCSButton>
            <span className="font-mono text-xs text-slate-400">NCSSendIcon</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <div className="flex items-center gap-2">
              <NCSIconButton variant="default" tooltip="提醒">
                <NCSBellIcon size={16} />
              </NCSIconButton>
              <NCSIconButton
                variant={liked ? 'danger' : 'default'}
                onClick={() => setLiked((v) => !v)}
                tooltip="喜欢"
              >
                <NCSHeartIcon liked={liked} size={16} />
              </NCSIconButton>
              <NCSIconButton variant="default" onClick={() => setLocked((v) => !v)} tooltip="锁定">
                <NCSLockIcon locked={locked} size={16} />
              </NCSIconButton>
            </div>
            <span className="font-mono text-xs text-slate-400">Bell / Heart / Lock</span>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <div className="flex items-center gap-2">
              <NCSIconButton variant="danger" tooltip="删除">
                <NCSTrashIcon size={16} />
              </NCSIconButton>
              <NCSIconButton variant="default" tooltip="搜索">
                <NCSSearchIcon size={16} />
              </NCSIconButton>
              <NCSIconButton
                variant="secondary"
                onClick={() => setChevronOpen((v) => !v)}
                tooltip="展开"
              >
                <NCSChevronIcon rotated={chevronOpen} size={16} />
              </NCSIconButton>
            </div>
            <span className="font-mono text-xs text-slate-400">Trash / Search / Chevron</span>
          </div>
        </div>
      </section>

      <NCSDivider />

      {/* Section 2: ProgressBar Animation Modes */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-neutral-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              进度条动画模式
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              拖动滑块或点击随机数值，对比五种不同的进度过渡曲线与质感。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <NCSButton
              size="sm"
              variant="outline"
              onClick={() => setProgressVal(Math.floor(15 + Math.random() * 82))}
              className="whitespace-nowrap shrink-0"
            >
              随机进度
            </NCSButton>
            <NCSButton
              size="sm"
              variant="ghost"
              onClick={() => setProgressVal(64)}
              className="whitespace-nowrap shrink-0"
            >
              重置
            </NCSButton>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 space-y-6">
          <NCSSlider
            label="控制数值"
            value={progressVal}
            min={0}
            max={100}
            unit="%"
            onChange={setProgressVal}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <NCSProgressBar
              label="弹性填充（spring）"
              value={progressVal}
              animation="spring"
              showPercentage
            />
            <NCSProgressBar
              label="斜纹流动（striped）"
              value={progressVal}
              variant="success"
              striped
              showPercentage
            />
            <NCSProgressBar
              label="光束脉冲（pulse）"
              value={progressVal}
              animation="pulse"
              showPercentage
            />
            <NCSProgressBar
              label="分段步进（stepped）"
              value={progressVal}
              variant="warning"
              animation="stepped"
              steps={6}
              showPercentage
            />
            <div className="md:col-span-2">
              <NCSProgressBar
                label="不定长往返（indeterminate）"
                value={0}
                indeterminate
              />
            </div>
          </div>
        </div>
      </section>

      <NCSDivider />

      {/* Section 3: NCSAnimations Presets */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-neutral-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              NCSAnimations 预设
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              点击单卡重播或查看物理曲线参数。
            </p>
          </div>

          <NCSButton
            size="sm"
            icon={<NCSRefreshIcon size={14} />}
            onClick={replayAll}
            className="whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            全部重播
          </NCSButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOTION_ITEMS.map((item) => {
            const active = selectedKey === item.key;
            const token = replayTokens[item.key] || 0;
            const variant = NCSAnimations[item.key] as any;

            return (
              <div
                key={item.key}
                onClick={() => setSelectedKey(item.key)}
                className={`rounded-2xl border bg-white dark:bg-neutral-900 p-4 flex flex-col justify-between gap-4 cursor-pointer transition-colors ${
                  active
                    ? 'border-sky-500'
                    : 'border-slate-200 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {item.label}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedKey(item.key);
                      triggerReplay(item.key);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/30 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    重播
                  </button>
                </div>

                <div className="h-24 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 flex items-center justify-center overflow-hidden">
                  {item.isStagger ? (
                    <motion.div
                      key={`${item.key}-${token}`}
                      variants={variant}
                      initial="hidden"
                      animate="show"
                      className="flex items-center gap-2"
                    >
                      {[0, 1, 2].map((idx) => (
                        <motion.div
                          key={idx}
                          variants={NCSAnimations.slideUpItem}
                          className="w-7 h-7 rounded-lg bg-sky-500"
                        />
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${item.key}-${token}`}
                      variants={variant}
                      initial="hidden"
                      animate="show"
                      className="w-12 h-12 rounded-xl bg-sky-500"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                NCSAnimatedPanel
              </h3>
              <NCSButton
                size="sm"
                variant="outline"
                onClick={() => setPanelOpen((v) => !v)}
                className="whitespace-nowrap shrink-0"
              >
                {panelOpen ? '收起' : '展开'}
              </NCSButton>
            </div>
            <div className="min-h-[120px] flex items-center justify-center">
              <NCSAnimatedPanel isOpen={panelOpen} className="w-full">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-950 text-xs text-slate-600 dark:text-slate-300 text-center">
                  面板显隐由 AnimatePresence 驱动，支持自动布局过渡。
                </div>
              </NCSAnimatedPanel>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CodeBlock code={selectedConfig} title={`NCSAnimations.${selectedKey}`} />
          </div>
        </div>
      </section>
    </div>
  );
};
