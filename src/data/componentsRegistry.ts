export type ComponentCategory = 'buttons' | 'forms' | 'layout' | 'feedback' | 'overlay';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ComponentSpec {
  id: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  propsDoc: PropDoc[];
  defaultProps: Record<string, any>;
  generateCode: (props: Record<string, any>) => string;
}

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  buttons: '按钮',
  forms: '表单',
  layout: '布局',
  feedback: '反馈',
  overlay: '浮层与导航',
};

export const COMPONENT_REGISTRY: ComponentSpec[] = [
  {
    id: 'NCSButton',
    name: 'NCSButton',
    category: 'buttons',
    summary: '带弹簧反馈、加载态与多变体的基础按钮控件。',
    propsDoc: [
      { name: 'variant', type: "'primary' | 'secondary' | 'danger' | 'ghost' | 'outline'", defaultValue: "'primary'", description: '按钮视觉变体' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '尺寸规格' },
      { name: 'isLoading', type: 'boolean', defaultValue: 'false', description: '加载态开关' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
      { name: 'icon', type: 'ReactNode', defaultValue: '-', description: '前置图标' },
    ],
    defaultProps: {
      children: '确认提交',
      variant: 'primary',
      size: 'md',
      showIcon: true,
      isLoading: false,
      disabled: false,
    },
    generateCode: (p) => `import { NCSButton } from '@xinshisoft/ui';

<NCSButton variant="${p.variant}" size="${p.size}">
  ${p.children}
</NCSButton>`,
  },
  {
    id: 'NCSIconButton',
    name: 'NCSIconButton',
    category: 'buttons',
    summary: '用于工具栏与紧凑操作区的纯图标按钮，支持圆形或圆角矩形。',
    propsDoc: [
      { name: 'variant', type: "'default' | 'primary' | 'secondary' | 'danger' | 'ghost'", defaultValue: "'default'", description: '按钮变体' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '尺寸规格' },
      { name: 'rounded', type: 'boolean', defaultValue: 'true', description: '全圆角或圆角矩形' },
      { name: 'tooltip', type: 'string', defaultValue: '-', description: '原生悬浮提示' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      variant: 'primary',
      size: 'md',
      rounded: true,
      tooltip: '刷新数据',
      disabled: false,
    },
    generateCode: (p) => `import { NCSIconButton, NCSRefreshIcon } from '@xinshisoft/ui';

<NCSIconButton variant="${p.variant}" size="${p.size}" tooltip="${p.tooltip}">
  <NCSRefreshIcon size={16} />
</NCSIconButton>`,
  },
  {
    id: 'NCSIcons',
    name: 'NCSIcons',
    category: 'buttons',
    summary: '响应按钮点击与状态切换的矢量微交互图标集，放入 NCSButton 时自动触发动画。',
    propsDoc: [
      { name: 'size', type: 'number', defaultValue: '16', description: '图标像素尺寸' },
      { name: 'triggerKey', type: 'number', defaultValue: '-', description: '外部递增触发器（嵌套在 NCSButton 内时自动触发）' },
      { name: 'direction', type: "'left' | 'right' | 'up' | 'down'", defaultValue: "'left'", description: 'NCSArrowIcon 方向' },
      { name: 'isOpen', type: 'boolean', defaultValue: '-', description: 'NCSMenuIcon 开关态' },
      { name: 'isDark', type: 'boolean', defaultValue: '-', description: 'NCSThemeIcon 日夜态' },
      { name: 'copied', type: 'boolean', defaultValue: '-', description: 'NCSCopyIcon 复制态' },
    ],
    defaultProps: {},
    generateCode: () => `import { NCSButton, NCSArrowIcon, NCSRefreshIcon, NCSSendIcon } from '@xinshisoft/ui';

<div className="flex flex-wrap gap-3">
  <NCSButton icon={<NCSArrowIcon direction="left" />}>返回</NCSButton>
  <NCSButton variant="outline" icon={<NCSRefreshIcon />}>刷新</NCSButton>
  <NCSButton variant="secondary" icon={<NCSSendIcon />}>发送</NCSButton>
</div>`,
  },
  {
    id: 'NCSInput',
    name: 'NCSInput',
    category: 'forms',
    summary: '支持标签、说明文字、前后置图标与错误提示的单行输入框。',
    propsDoc: [
      { name: 'label', type: 'string', defaultValue: '-', description: '字段标签' },
      { name: 'description', type: 'string', defaultValue: '-', description: '辅助说明' },
      { name: 'error', type: 'string', defaultValue: '-', description: '校验错误文本' },
      { name: 'placeholder', type: 'string', defaultValue: '-', description: '占位提示' },
      { name: 'leftIcon', type: 'ReactNode', defaultValue: '-', description: '左侧图标' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '电子邮箱',
      placeholder: 'name@example.com',
      description: '',
      error: '',
      showLeftIcon: true,
      disabled: false,
    },
    generateCode: (p) => `import { NCSInput } from '@xinshisoft/ui';

<NCSInput
  label="${p.label}"
  placeholder="${p.placeholder}"
/>`,
  },
  {
    id: 'NCSToggle',
    name: 'NCSToggle',
    category: 'forms',
    summary: '支持点击与横向拖拽切换的弹簧开关控件。',
    propsDoc: [
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '开关主标签' },
      { name: 'enabled', type: 'boolean', defaultValue: 'false', description: '当前开关状态' },
      { name: 'onChange', type: '(enabled: boolean) => void', defaultValue: '-', description: '状态变更回调' },
      { name: 'description', type: 'ReactNode', defaultValue: '-', description: '补充描述' },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: '尺寸规格' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '自动保存',
      description: '变更后立即写入本地记录',
      size: 'md',
      enabled: true,
      disabled: false,
    },
    generateCode: (p) => `import { NCSToggle } from '@xinshisoft/ui';

<NCSToggle
  label="${p.label}"
  enabled={enabled}
  onChange={setEnabled}
/>`,
  },
  {
    id: 'NCSCheckbox',
    name: 'NCSCheckbox',
    category: 'forms',
    summary: '简洁的复选框控件，支持标签与说明文字。',
    propsDoc: [
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '选项文案' },
      { name: 'checked', type: 'boolean', defaultValue: 'false', description: '选中状态' },
      { name: 'onChange', type: '(checked: boolean) => void', defaultValue: '-', description: '选中变更回调' },
      { name: 'description', type: 'ReactNode', defaultValue: '-', description: '辅助说明' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '接收邮件提醒',
      description: '仅在有重要更新时发送通知',
      checked: true,
      disabled: false,
    },
    generateCode: (p) => `import { NCSCheckbox } from '@xinshisoft/ui';

<NCSCheckbox
  label="${p.label}"
  checked={checked}
  onChange={setChecked}
/>`,
  },
  {
    id: 'NCSSlider',
    name: 'NCSSlider',
    category: 'forms',
    summary: '带等宽数值显示的连续区间滑动条。',
    propsDoc: [
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '标签名称' },
      { name: 'value', type: 'number', defaultValue: '-', description: '当前数值' },
      { name: 'min', type: 'number', defaultValue: '0', description: '最小值' },
      { name: 'max', type: 'number', defaultValue: '100', description: '最大值' },
      { name: 'step', type: 'number', defaultValue: '1', description: '步长' },
      { name: 'unit', type: 'string | ((val: number) => string)', defaultValue: '-', description: '单位后缀' },
    ],
    defaultProps: {
      label: '音量大小',
      value: 72,
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      disabled: false,
    },
    generateCode: (p) => `import { NCSSlider } from '@xinshisoft/ui';

<NCSSlider
  label="${p.label}"
  value={value}
  min={0}
  max={100}
  unit="%"
  onChange={setValue}
/>`,
  },
  {
    id: 'NCSNumberStepper',
    name: 'NCSNumberStepper',
    category: 'forms',
    summary: '带加减按钮与边界限制的数字步进器。',
    propsDoc: [
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '字段名称' },
      { name: 'value', type: 'number', defaultValue: '0', description: '当前数值' },
      { name: 'min', type: 'number', defaultValue: '-Infinity', description: '最小值' },
      { name: 'max', type: 'number', defaultValue: 'Infinity', description: '最大值' },
      { name: 'step', type: 'number', defaultValue: '1', description: '步进值' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '购买数量',
      value: 4,
      min: 1,
      max: 16,
      step: 1,
      disabled: false,
    },
    generateCode: (p) => `import { NCSNumberStepper } from '@xinshisoft/ui';

<NCSNumberStepper
  label="${p.label}"
  value={count}
  min={1}
  max={16}
  onChange={setCount}
/>`,
  },
  {
    id: 'NCSSegmented',
    name: 'NCSSegmented',
    category: 'forms',
    summary: '多选项分段控制器，适合模式切换与紧凑参数选择。',
    propsDoc: [
      { name: 'options', type: 'NCSSegmentedOption<T>[]', defaultValue: '-', description: '选项列表' },
      { name: 'value', type: 'T', defaultValue: '-', description: '当前选中值' },
      { name: 'onChange', type: '(value: T) => void', defaultValue: '-', description: '切换回调' },
      { name: 'compact', type: 'boolean', defaultValue: 'false', description: '紧凑尺寸模式' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '视图模式',
      value: 'auto',
      compact: false,
      disabled: false,
    },
    generateCode: (p) => `import { NCSSegmented } from '@xinshisoft/ui';

<NCSSegmented
  label="${p.label}"
  value={mode}
  onChange={setMode}
  options={[
    { value: 'auto', label: '自动' },
    { value: 'fast', label: '列表' },
    { value: 'precision', label: '网格' },
  ]}
/>`,
  },
  {
    id: 'NCSSelect',
    name: 'NCSSelect',
    category: 'forms',
    summary: '自定义动画下拉选择器，支持搜索过滤、键盘导航、清除按钮与选项描述。',
    propsDoc: [
      { name: 'options', type: 'NCSSelectOption<T>[]', defaultValue: '-', description: '选项数组（支持 description 与 disabled）' },
      { name: 'value', type: 'T', defaultValue: '-', description: '当前值' },
      { name: 'onChange', type: '(value: T) => void', defaultValue: '-', description: '值变化回调' },
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '字段标签' },
      { name: 'placeholder', type: 'string', defaultValue: "'请选择'", description: '未选择时的占位文本' },
      { name: 'searchable', type: 'boolean', defaultValue: 'false', description: '开启选项搜索框' },
      { name: 'clearable', type: 'boolean', defaultValue: 'false', description: '显示快速清除按钮' },
      { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态' },
    ],
    defaultProps: {
      label: '界面语言',
      value: 'zh-CN',
      searchable: true,
      clearable: true,
      disabled: false,
    },
    generateCode: (p) => `import { NCSSelect } from '@xinshisoft/ui';

<NCSSelect
  label="${p.label}"
  value={lang}
  searchable
  clearable
  onChange={setLang}
  options={[
    { value: 'zh-CN', label: '简体中文', description: 'China Mainland' },
    { value: 'en-US', label: 'English', description: 'United States' },
    { value: 'ja-JP', label: '日本語', description: 'Japan' },
  ]}
/>`,
  },
  {
    id: 'NCSCard',
    name: 'NCSCard',
    category: 'layout',
    summary: '带入场动效、可选页眉与页脚的结构化卡片容器。',
    propsDoc: [
      { name: 'title', type: 'ReactNode', defaultValue: '-', description: '卡片标题' },
      { name: 'subtitle', type: 'ReactNode', defaultValue: '-', description: '标题副文' },
      { name: 'headerAction', type: 'ReactNode', defaultValue: '-', description: '右上角操作节点' },
      { name: 'footer', type: 'ReactNode', defaultValue: '-', description: '底部区域' },
      { name: 'onClick', type: '() => void', defaultValue: '-', description: '整卡点击回调' },
    ],
    defaultProps: {
      title: '基础资料',
      showFooter: true,
      showAction: true,
      clickable: false,
    },
    generateCode: (p) => `import { NCSCard, NCSButton } from '@xinshisoft/ui';

<NCSCard
  title="${p.title}"
  headerAction={<NCSButton size="sm" variant="ghost">编辑</NCSButton>}
  footer={<div className="flex justify-end"><NCSButton size="sm">保存</NCSButton></div>}
>
  <p className="text-sm text-slate-600 dark:text-slate-300">
    卡片主体内容区，支持任意组合布局。
  </p>
</NCSCard>`,
  },
  {
    id: 'NCSHeader',
    name: 'NCSHeader',
    category: 'layout',
    summary: '支持返回按钮、居中对齐与右侧操作区的页面标题栏。',
    propsDoc: [
      { name: 'title', type: 'ReactNode', defaultValue: '-', description: '主标题' },
      { name: 'subtitle', type: 'ReactNode', defaultValue: '-', description: '副标题' },
      { name: 'onBack', type: '() => void', defaultValue: '-', description: '返回按钮回调' },
      { name: 'center', type: 'boolean', defaultValue: 'false', description: '是否居中显示' },
      { name: 'actions', type: 'ReactNode', defaultValue: '-', description: '右侧操作区' },
    ],
    defaultProps: {
      title: '账户设置',
      showBack: true,
      center: false,
      showActions: true,
    },
    generateCode: (p) => `import { NCSHeader, NCSButton } from '@xinshisoft/ui';

<NCSHeader
  title="${p.title}"
  onBack={() => history.back()}
  actions={<NCSButton size="sm">保存</NCSButton>}
/>`,
  },
  {
    id: 'NCSAccordion',
    name: 'NCSAccordion',
    category: 'layout',
    summary: '支持受控与非受控模式、带平滑高度展开的折叠面板。',
    propsDoc: [
      { name: 'title', type: 'ReactNode', defaultValue: '-', description: '折叠标题' },
      { name: 'defaultExpanded', type: 'boolean', defaultValue: 'false', description: '默认展开状态' },
      { name: 'isExpanded', type: 'boolean', defaultValue: '-', description: '受控展开状态' },
      { name: 'onToggle', type: '(expanded: boolean) => void', defaultValue: '-', description: '切换回调' },
      { name: 'badge', type: 'ReactNode', defaultValue: '-', description: '标题右侧标记' },
    ],
    defaultProps: {
      title: '常见问题说明',
      defaultExpanded: true,
      showBadge: false,
    },
    generateCode: (p) => `import { NCSAccordion } from '@xinshisoft/ui';

<NCSAccordion title="${p.title}" defaultExpanded>
  <p className="text-xs text-slate-600 dark:text-slate-300">
    折叠面板内部详情内容。
  </p>
</NCSAccordion>`,
  },
  {
    id: 'NCSAnimatedPanel',
    name: 'NCSAnimatedPanel',
    category: 'layout',
    summary: '基于 AnimatePresence 的条件显隐动画面板。',
    propsDoc: [
      { name: 'isOpen', type: 'boolean', defaultValue: '-', description: '控制显示或隐藏' },
      { name: 'children', type: 'ReactNode', defaultValue: '-', description: '面板内容' },
      { name: 'className', type: 'string', defaultValue: "''", description: '自定义样式类' },
    ],
    defaultProps: {
      isOpen: true,
      contentText: '展开面板内容区域',
    },
    generateCode: () => `import { NCSAnimatedPanel } from '@xinshisoft/ui';

<NCSAnimatedPanel isOpen={isOpen}>
  <div className="p-4 rounded-xl border border-slate-200 dark:border-neutral-800">
    展开面板内容区域
  </div>
</NCSAnimatedPanel>`,
  },
  {
    id: 'NCSBadge',
    name: 'NCSBadge',
    category: 'feedback',
    summary: '状态标识徽章，提供多种语义配色与可选圆点指示。',
    propsDoc: [
      { name: 'variant', type: "'default' | 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'info'", defaultValue: "'default'", description: '语义色系' },
      { name: 'size', type: "'xs' | 'sm' | 'md'", defaultValue: "'sm'", description: '尺寸' },
      { name: 'dot', type: 'boolean', defaultValue: 'false', description: '前置状态圆点' },
    ],
    defaultProps: {
      children: '进行中',
      variant: 'success',
      size: 'sm',
      dot: true,
    },
    generateCode: (p) => `import { NCSBadge } from '@xinshisoft/ui';

<NCSBadge variant="${p.variant}" size="${p.size}" dot>
  ${p.children}
</NCSBadge>`,
  },
  {
    id: 'NCSAlert',
    name: 'NCSAlert',
    category: 'feedback',
    summary: '带语义图标与可关闭按钮的提示横幅。',
    propsDoc: [
      { name: 'title', type: 'ReactNode', defaultValue: '-', description: '提示标题' },
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: '提示类型' },
      { name: 'onClose', type: '() => void', defaultValue: '-', description: '关闭按钮回调' },
    ],
    defaultProps: {
      title: '系统通知',
      children: '您的个人资料已更新，将在下次登录时同步生效。',
      variant: 'info',
      closable: true,
    },
    generateCode: (p) => `import { NCSAlert } from '@xinshisoft/ui';

<NCSAlert variant="${p.variant}" title="${p.title}" onClose={onClose}>
  ${p.children}
</NCSAlert>`,
  },
  {
    id: 'NCSProgressBar',
    name: 'NCSProgressBar',
    category: 'feedback',
    summary: '多动效进度条，支持弹簧填充、流光脉冲、动态斜纹、分段步进与不定长加载。',
    propsDoc: [
      { name: 'value', type: 'number', defaultValue: '-', description: '当前进度值' },
      { name: 'max', type: 'number', defaultValue: '100', description: '最大值' },
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '进度标签' },
      { name: 'showPercentage', type: 'boolean', defaultValue: 'false', description: '显示百分比' },
      { name: 'variant', type: "'primary' | 'success' | 'warning' | 'danger'", defaultValue: "'primary'", description: '色彩变体' },
      { name: 'animation', type: "'smooth' | 'spring' | 'pulse' | 'stepped'", defaultValue: "'smooth'", description: '动画模式' },
      { name: 'striped', type: 'boolean', defaultValue: 'false', description: '流动斜纹效果' },
      { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: '不定长往返动画' },
      { name: 'steps', type: 'number', defaultValue: '5', description: 'stepped 模式分段数' },
    ],
    defaultProps: {
      label: '文件上传进度',
      value: 68,
      variant: 'primary',
      animation: 'spring',
      striped: true,
      showPercentage: true,
    },
    generateCode: (p) => `import { NCSProgressBar } from '@xinshisoft/ui';

<NCSProgressBar
  label="${p.label}"
  value={${p.value}}
  variant="${p.variant}"
  animation="spring"
  striped
  showPercentage
/>`,
  },
  {
    id: 'NCSSpinner',
    name: 'NCSSpinner',
    category: 'feedback',
    summary: '轻量级加载旋转指示器，支持附加文字提示。',
    propsDoc: [
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '图标尺寸' },
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '伴随文本' },
    ],
    defaultProps: {
      size: 'md',
      label: '加载中',
    },
    generateCode: (p) => `import { NCSSpinner } from '@xinshisoft/ui';

<NCSSpinner size="${p.size}" label="${p.label}" />`,
  },
  {
    id: 'NCSEmptyState',
    name: 'NCSEmptyState',
    category: 'feedback',
    summary: '用于无数据列表或初始引导状态的空状态占位视图。',
    propsDoc: [
      { name: 'title', type: 'ReactNode', defaultValue: '-', description: '空状态标题' },
      { name: 'description', type: 'ReactNode', defaultValue: '-', description: '引导说明' },
      { name: 'icon', type: 'ReactNode', defaultValue: '-', description: '居中图标' },
      { name: 'action', type: 'ReactNode', defaultValue: '-', description: '引导操作按钮' },
    ],
    defaultProps: {
      title: '暂无记录',
      description: '点击下方按钮创建第一条数据。',
      showAction: true,
    },
    generateCode: (p) => `import { NCSEmptyState, NCSButton } from '@xinshisoft/ui';

<NCSEmptyState
  title="${p.title}"
  description="${p.description}"
  action={<NCSButton size="sm">新建记录</NCSButton>}
/>`,
  },
  {
    id: 'NCSDivider',
    name: 'NCSDivider',
    category: 'feedback',
    summary: '水平或垂直分割线，支持居中嵌入分组标签。',
    propsDoc: [
      { name: 'label', type: 'ReactNode', defaultValue: '-', description: '居中分隔文字' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: '方向' },
    ],
    defaultProps: {
      orientation: 'horizontal',
      label: '其他选项',
    },
    generateCode: (p) => `import { NCSDivider } from '@xinshisoft/ui';

<NCSDivider orientation="${p.orientation}" label="${p.label}" />`,
  },
  {
    id: 'NCSTooltip',
    name: 'NCSTooltip',
    category: 'feedback',
    summary: '悬浮或聚焦触发的四角方位气泡提示。',
    propsDoc: [
      { name: 'content', type: 'ReactNode', defaultValue: '-', description: '提示文本' },
      { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'top'", description: '弹出方向' },
      { name: 'children', type: 'ReactNode', defaultValue: '-', description: '触发目标元素' },
    ],
    defaultProps: {
      content: '复制文本内容',
      position: 'top',
    },
    generateCode: (p) => `import { NCSTooltip, NCSButton } from '@xinshisoft/ui';

<NCSTooltip content="${p.content}" position="${p.position}">
  <NCSButton variant="outline">悬停查看</NCSButton>
</NCSTooltip>`,
  },
  {
    id: 'NCSTabs',
    name: 'NCSTabs',
    category: 'overlay',
    summary: '支持键盘左右方向键、触控滑动手势与平滑过渡的多页签容器。',
    propsDoc: [
      { name: 'tabs', type: 'NCSTab[]', defaultValue: '-', description: '页签配置数组' },
      { name: 'activeTab', type: 'string', defaultValue: '-', description: '当前激活 ID' },
      { name: 'onChange', type: '(id: string) => void', defaultValue: '-', description: '切换回调' },
      { name: 'compact', type: 'boolean', defaultValue: 'false', description: '紧凑头部模式' },
    ],
    defaultProps: {
      compact: false,
      disableThird: false,
    },
    generateCode: () => `import { NCSTabs } from '@xinshisoft/ui';

<NCSTabs
  activeTab={activeTab}
  onChange={setActiveTab}
  tabs={[
    { id: 'general', label: '常规', content: <div className="p-4">常规设置</div> },
    { id: 'rules', label: '偏好', content: <div className="p-4">偏好设置</div> },
  ]}
/>`,
  },
  {
    id: 'NCSModal',
    name: 'NCSModal',
    category: 'overlay',
    summary: '支持 Esc 关闭、背景点击关闭与移动端全屏自适应的模态对话框。',
    propsDoc: [
      { name: 'isOpen', type: 'boolean', defaultValue: '-', description: '控制显示状态' },
      { name: 'onClose', type: '() => void', defaultValue: '-', description: '关闭回调' },
      { name: 'fullScreenOnMobile', type: 'boolean', defaultValue: 'true', description: '移动端是否全屏' },
      { name: 'closeOnEsc', type: 'boolean', defaultValue: 'true', description: '支持 Esc 键关闭' },
    ],
    defaultProps: {
      fullScreenOnMobile: false,
      closeOnEsc: true,
      title: '新建项目',
    },
    generateCode: (p) => `import { NCSModal, NCSHeader, NCSButton } from '@xinshisoft/ui';

<NCSModal isOpen={isOpen} onClose={onClose} className="p-6 max-w-md w-full">
  <NCSHeader title="${p.title}" />
  <div className="mt-4 flex justify-end gap-2">
    <NCSButton variant="secondary" onClick={onClose}>取消</NCSButton>
    <NCSButton onClick={onClose}>确定</NCSButton>
  </div>
</NCSModal>`,
  },
  {
    id: 'NCSConfirmDialog',
    name: 'NCSConfirmDialog',
    category: 'overlay',
    summary: '面向危险操作或二次确认场景的快捷确认弹窗。',
    propsDoc: [
      { name: 'isOpen', type: 'boolean', defaultValue: '-', description: '显隐状态' },
      { name: 'title', type: 'string', defaultValue: '-', description: '确认标题' },
      { name: 'description', type: 'ReactNode', defaultValue: '-', description: '说明文案' },
      { name: 'variant', type: "'danger' | 'primary'", defaultValue: "'danger'", description: '主按钮样式' },
      { name: 'confirmText', type: 'string', defaultValue: "'确认'", description: '确认按钮文字' },
      { name: 'cancelText', type: 'string', defaultValue: "'取消'", description: '取消按钮文字' },
    ],
    defaultProps: {
      title: '删除此项目',
      description: '删除后数据将无法恢复，请确认是否继续操作。',
      variant: 'danger',
      confirmText: '确认删除',
      cancelText: '取消',
    },
    generateCode: (p) => `import { NCSConfirmDialog } from '@xinshisoft/ui';

<NCSConfirmDialog
  isOpen={isOpen}
  title="${p.title}"
  description="${p.description}"
  onConfirm={onConfirm}
  onCancel={onCancel}
/>`,
  },
];

export const getComponentSpec = (id: string): ComponentSpec =>
  COMPONENT_REGISTRY.find((c) => c.id === id) || COMPONENT_REGISTRY[0];
