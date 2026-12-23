import React, { useState } from 'react';
import { Inbox, Search, Zap } from 'lucide-react';
import {
  NCSAccordion,
  NCSAlert,
  NCSAnimatedPanel,
  NCSArrowIcon,
  NCSBadge,
  NCSBellIcon,
  NCSButton,
  NCSCheckbox,
  NCSConfirmDialog,
  NCSCopyIcon,
  NCSDivider,
  NCSEmptyState,
  NCSHeader,
  NCSHeartIcon,
  NCSIconButton,
  NCSInput,
  NCSLockIcon,
  NCSMenuIcon,
  NCSModal,
  NCSNumberStepper,
  NCSProgressBar,
  NCSRefreshIcon,
  NCSSegmented,
  NCSSelect,
  NCSSendIcon,
  NCSSlider,
  NCSSpinner,
  NCSTabs,
  NCSThemeIcon,
  NCSToggle,
  NCSTooltip,
  NCSCard,
} from '@ncs-ui';

interface ComponentStageProps {
  componentId: string;
  propsState: Record<string, any>;
}

export const ComponentStage: React.FC<ComponentStageProps> = ({
  componentId,
  propsState,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [activeTab, setActiveTab] = useState('general');
  const [panelOpen, setPanelOpen] = useState(true);
  const [localToggle, setLocalToggle] = useState(true);
  const [localCheck, setLocalCheck] = useState(true);
  const [localSlider, setLocalSlider] = useState(72);
  const [localStepper, setLocalStepper] = useState(4);
  const [localSegmented, setLocalSegmented] = useState('auto');
  const [localSelect, setLocalSelect] = useState('zh-CN');

  // Icon demo local states
  const [menuOpen, setMenuOpen] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [copiedDemo, setCopiedDemo] = useState(false);
  const [likedDemo, setLikedDemo] = useState(false);
  const [lockedDemo, setLockedDemo] = useState(true);

  switch (componentId) {
    case 'NCSButton':
      return (
        <NCSButton
          variant={propsState.variant}
          size={propsState.size}
          isLoading={propsState.isLoading}
          disabled={propsState.disabled}
          icon={propsState.showIcon ? <Zap className="w-4 h-4" /> : undefined}
          className="whitespace-nowrap shrink-0"
        >
          {propsState.children || '按钮'}
        </NCSButton>
      );

    case 'NCSIconButton':
      return (
        <NCSIconButton
          variant={propsState.variant}
          size={propsState.size}
          rounded={propsState.rounded}
          tooltip={propsState.tooltip}
          disabled={propsState.disabled}
        >
          <NCSRefreshIcon size={16} />
        </NCSIconButton>
      );

    case 'NCSIcons':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <NCSButton size="sm" icon={<NCSArrowIcon direction="left" size={14} />} className="whitespace-nowrap shrink-0">
            返回
          </NCSButton>
          <NCSIconButton variant="primary" tooltip="刷新">
            <NCSRefreshIcon size={16} />
          </NCSIconButton>
          <NCSIconButton variant="secondary" onClick={() => setMenuOpen((v) => !v)} tooltip="菜单">
            <NCSMenuIcon isOpen={menuOpen} size={16} />
          </NCSIconButton>
          <NCSIconButton variant="default" onClick={() => setNightMode((v) => !v)} tooltip="日夜">
            <NCSThemeIcon isDark={nightMode} size={16} />
          </NCSIconButton>
          <NCSIconButton
            variant="default"
            onClick={() => {
              setCopiedDemo(true);
              window.setTimeout(() => setCopiedDemo(false), 1200);
            }}
            tooltip="复制"
          >
            <NCSCopyIcon copied={copiedDemo} size={15} />
          </NCSIconButton>
          <NCSIconButton variant="default" tooltip="提醒">
            <NCSBellIcon size={16} />
          </NCSIconButton>
          <NCSIconButton
            variant={likedDemo ? 'danger' : 'default'}
            onClick={() => setLikedDemo((v) => !v)}
            tooltip="喜欢"
          >
            <NCSHeartIcon liked={likedDemo} size={16} />
          </NCSIconButton>
          <NCSIconButton variant="default" onClick={() => setLockedDemo((v) => !v)} tooltip="锁定">
            <NCSLockIcon locked={lockedDemo} size={16} />
          </NCSIconButton>
          <NCSIconButton variant="primary" tooltip="发送">
            <NCSSendIcon size={15} />
          </NCSIconButton>
        </div>
      );

    case 'NCSInput':
      return (
        <div className="w-full max-w-sm">
          <NCSInput
            label={propsState.label}
            placeholder={propsState.placeholder}
            description={propsState.description || undefined}
            error={propsState.error || undefined}
            disabled={propsState.disabled}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            leftIcon={propsState.showLeftIcon ? <Search className="w-4 h-4" /> : undefined}
          />
        </div>
      );

    case 'NCSToggle':
      return (
        <div className="w-full max-w-sm">
          <NCSToggle
            label={propsState.label || '开关'}
            description={propsState.description || undefined}
            size={propsState.size}
            enabled={localToggle}
            disabled={propsState.disabled}
            onChange={setLocalToggle}
          />
        </div>
      );

    case 'NCSCheckbox':
      return (
        <div className="w-full max-w-sm">
          <NCSCheckbox
            label={propsState.label || '复选框'}
            description={propsState.description || undefined}
            checked={localCheck}
            disabled={propsState.disabled}
            onChange={setLocalCheck}
          />
        </div>
      );

    case 'NCSSlider':
      return (
        <div className="w-full max-w-sm">
          <NCSSlider
            label={propsState.label}
            value={localSlider}
            min={Number(propsState.min ?? 0)}
            max={Number(propsState.max ?? 100)}
            step={Number(propsState.step ?? 1)}
            unit={propsState.unit}
            disabled={propsState.disabled}
            onChange={setLocalSlider}
          />
        </div>
      );

    case 'NCSNumberStepper':
      return (
        <div className="w-full max-w-xs">
          <NCSNumberStepper
            label={propsState.label}
            value={localStepper}
            min={Number(propsState.min ?? 1)}
            max={Number(propsState.max ?? 16)}
            step={Number(propsState.step ?? 1)}
            disabled={propsState.disabled}
            onChange={setLocalStepper}
          />
        </div>
      );

    case 'NCSSegmented':
      return (
        <div className="w-full max-w-sm">
          <NCSSegmented
            label={propsState.label}
            value={localSegmented}
            compact={propsState.compact}
            disabled={propsState.disabled}
            onChange={setLocalSegmented}
            options={[
              { value: 'auto', label: '自动' },
              { value: 'fast', label: '列表' },
              { value: 'precision', label: '网格' },
            ]}
          />
        </div>
      );

    case 'NCSSelect':
      return (
        <div className="w-full max-w-xs">
          <NCSSelect
            label={propsState.label}
            value={localSelect}
            searchable={Boolean(propsState.searchable)}
            clearable={Boolean(propsState.clearable)}
            disabled={propsState.disabled}
            onChange={setLocalSelect}
            options={[
              { value: 'zh-CN', label: '简体中文', description: 'China Mainland' },
              { value: 'en-US', label: 'English', description: 'United States' },
              { value: 'ja-JP', label: '日本語', description: 'Japan' },
              { value: 'fr-FR', label: 'Français', description: '禁用演示', disabled: true },
            ]}
          />
        </div>
      );

    case 'NCSCard':
      return (
        <div className="w-full max-w-md">
          <NCSCard
            title={propsState.title}
            headerAction={
              propsState.showAction ? (
                <NCSButton size="sm" variant="ghost" className="whitespace-nowrap shrink-0">
                  编辑
                </NCSButton>
              ) : undefined
            }
            footer={
              propsState.showFooter ? (
                <div className="flex justify-end gap-2">
                  <NCSButton size="sm" variant="secondary" className="whitespace-nowrap shrink-0">
                    重置
                  </NCSButton>
                  <NCSButton size="sm" className="whitespace-nowrap shrink-0">
                    保存
                  </NCSButton>
                </div>
              ) : undefined
            }
          >
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              结构化内容卡片支持统一的边界与入场过渡，适用于资料展示或设置区块。
            </p>
          </NCSCard>
        </div>
      );

    case 'NCSHeader':
      return (
        <div className="w-full max-w-lg p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
          <NCSHeader
            title={propsState.title || '账户设置'}
            center={propsState.center}
            onBack={propsState.showBack ? () => {} : undefined}
            actions={
              propsState.showActions && !propsState.center ? (
                <NCSButton size="sm" className="whitespace-nowrap shrink-0">
                  保存
                </NCSButton>
              ) : undefined
            }
          />
        </div>
      );

    case 'NCSAccordion':
      return (
        <div className="w-full max-w-md">
          <NCSAccordion
            title={propsState.title || '常见问题说明'}
            defaultExpanded={propsState.defaultExpanded}
          >
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p>支持点击标题栏展开或收起详细内容。</p>
              <p>可同时作为受控或非受控组件使用。</p>
            </div>
          </NCSAccordion>
        </div>
      );

    case 'NCSAnimatedPanel':
      return (
        <div className="w-full max-w-md space-y-4">
          <div className="flex justify-center">
            <NCSButton
              size="sm"
              variant="outline"
              onClick={() => setPanelOpen((v) => !v)}
              className="whitespace-nowrap shrink-0"
            >
              {panelOpen ? '收起面板' : '展开面板'}
            </NCSButton>
          </div>
          <NCSAnimatedPanel isOpen={panelOpen}>
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm text-slate-700 dark:text-slate-200 text-center">
              {propsState.contentText || '展开面板内容区域'}
            </div>
          </NCSAnimatedPanel>
        </div>
      );

    case 'NCSBadge':
      return (
        <NCSBadge variant={propsState.variant} size={propsState.size} dot={propsState.dot}>
          {propsState.children || '进行中'}
        </NCSBadge>
      );

    case 'NCSAlert':
      return (
        <div className="w-full max-w-md">
          {alertVisible ? (
            <NCSAlert
              variant={propsState.variant}
              title={propsState.title || undefined}
              onClose={propsState.closable ? () => setAlertVisible(false) : undefined}
            >
              {propsState.children}
            </NCSAlert>
          ) : (
            <div className="flex justify-center">
              <NCSButton size="sm" variant="outline" onClick={() => setAlertVisible(true)} className="whitespace-nowrap shrink-0">
                恢复提示
              </NCSButton>
            </div>
          )}
        </div>
      );

    case 'NCSProgressBar':
      return (
        <div className="w-full max-w-md">
          <NCSProgressBar
            label={propsState.label}
            value={Number(propsState.value ?? 68)}
            variant={propsState.variant}
            animation={propsState.animation || 'spring'}
            striped={Boolean(propsState.striped)}
            showPercentage={propsState.showPercentage}
          />
        </div>
      );

    case 'NCSSpinner':
      return <NCSSpinner size={propsState.size} label={propsState.label || undefined} />;

    case 'NCSEmptyState':
      return (
        <div className="w-full max-w-md">
          <NCSEmptyState
            title={propsState.title}
            description={propsState.description || undefined}
            icon={<Inbox className="w-5 h-5" />}
            action={
              propsState.showAction ? (
                <NCSButton size="sm" className="whitespace-nowrap shrink-0">
                  新建记录
                </NCSButton>
              ) : undefined
            }
          />
        </div>
      );

    case 'NCSDivider':
      return (
        <div className="w-full max-w-md flex items-center justify-center">
          <NCSDivider orientation="horizontal" label={propsState.label || undefined} className="w-full" />
        </div>
      );

    case 'NCSTooltip':
      return (
        <NCSTooltip content={propsState.content || '提示文本'} position={propsState.position}>
          <NCSButton variant="outline" className="whitespace-nowrap shrink-0">
            悬停查看
          </NCSButton>
        </NCSTooltip>
      );

    case 'NCSTabs':
      return (
        <div className="w-full max-w-lg h-56 rounded-2xl border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden flex flex-col">
          <NCSTabs
            activeTab={activeTab}
            onChange={setActiveTab}
            compact={propsState.compact}
            tabs={[
              {
                id: 'general',
                label: '常规',
                content: <div className="p-5 text-sm text-slate-600 dark:text-slate-300">支持点击页签、键盘左右键或横向拖拽手势切换视图。</div>,
              },
              {
                id: 'rules',
                label: '偏好',
                content: <div className="p-5 text-sm text-slate-600 dark:text-slate-300">界面显示与语言偏好设置列表。</div>,
              },
              {
                id: 'logs',
                label: '记录',
                content: <div className="p-5 text-sm text-slate-600 dark:text-slate-300">最近一次操作记录明细。</div>,
              },
            ]}
          />
        </div>
      );

    case 'NCSModal':
      return (
        <div className="flex flex-col items-center gap-3">
          <NCSButton onClick={() => setModalOpen(true)} className="whitespace-nowrap shrink-0">
            打开弹窗
          </NCSButton>
          <NCSModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            fullScreenOnMobile={propsState.fullScreenOnMobile}
            closeOnEsc={propsState.closeOnEsc}
            className="p-6 max-w-md w-full"
          >
            <NCSHeader title={propsState.title || '新建项目'} />
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              点击遮罩层或按下 Esc 键可关闭当前模态窗口。
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <NCSButton variant="secondary" onClick={() => setModalOpen(false)} className="whitespace-nowrap shrink-0">
                取消
              </NCSButton>
              <NCSButton onClick={() => setModalOpen(false)} className="whitespace-nowrap shrink-0">
                确定
              </NCSButton>
            </div>
          </NCSModal>
        </div>
      );

    case 'NCSConfirmDialog':
      return (
        <div className="flex flex-col items-center gap-3">
          <NCSButton
            variant={propsState.variant === 'danger' ? 'danger' : 'primary'}
            onClick={() => setConfirmOpen(true)}
            className="whitespace-nowrap shrink-0"
          >
            触发确认框
          </NCSButton>
          <NCSConfirmDialog
            isOpen={confirmOpen}
            title={propsState.title || '删除此项目'}
            description={propsState.description || '删除后无法恢复。'}
            variant={propsState.variant}
            confirmText={propsState.confirmText || '确认'}
            cancelText={propsState.cancelText || '取消'}
            onConfirm={() => setConfirmOpen(false)}
            onCancel={() => setConfirmOpen(false)}
          />
        </div>
      );

    default:
      return null;
  }
};
