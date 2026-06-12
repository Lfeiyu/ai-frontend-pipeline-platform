# UI 设计规范

> 此文件定义项目的 UI 风格、颜色、字体、间距、组件规范。

---

## 颜色体系

| 用途 | CSS 变量 | 值 |
|------|----------|-----|
| 主色 | --color-primary | #2563eb |
| 主色悬停 | --color-primary-hover | #1d4ed8 |
| 成功 | --color-success | #059669 |
| 警告 | --color-warning | #d97706 |
| 错误 | --color-error | #dc2626 |
| 文字主色 | --color-text | #111827 |
| 文字次色 | --color-text-secondary | #6b7280 |
| 背景色 | --color-bg | #f9fafb |
| 边框色 | --color-border | #e5e7eb |

## 字体

| 用途 | 字号 | 字重 |
|------|------|------|
| 页面标题 | 24px | 600 |
| 卡片标题 | 18px | 600 |
| 正文 | 14px | 400 |
| 辅助文字 | 12px | 400 |

## 间距

基准单位 4px，常用间距：
- 4px / 8px / 12px / 16px / 24px / 32px / 48px

## 圆角

- 按钮：6px
- 卡片：8px
- 输入框：6px
- 弹窗：12px

## 组件规范

### 按钮
- 高度 36px，内边距 0 16px
- 主按钮：蓝底白字
- 次要按钮：白底蓝边蓝字
- 危险按钮：红底白字
- 禁用状态：灰底灰字，cursor: not-allowed

### 输入框
- 高度 36px
- 边框 1px solid var(--color-border)
- 聚焦边框：1px solid var(--color-primary)
- 错误状态：1px solid var(--color-error)

### 表格
- 表头背景 #f3f4f6
- 行高 48px
- 斑马纹：奇数行白底，偶数行 #f9fafb

### 卡片
- 圆角 8px
- 边框 1px solid var(--color-border)
- 内边距 16px / 24px
- 阴影 0 1px 3px rgba(0,0,0,0.1)

## 空状态
- 图标 + 提示文字 + 操作按钮
- 居中显示

## 加载状态
- 使用旋转动画或骨架屏
- 禁止空白等待

## 注意事项
- 新增组件必须参考以上规范
- 如需偏离规范，必须先确认并更新此文档
