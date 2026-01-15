# 信用社区AI赋能平台 - Figma设计稿说明

## 📐 Figma 设计稿使用指南

本文档说明如何使用 Figma 设计稿进行开发协作。

---

## 1. Figma 文件结构

### 1.1 页面组织

```
信用社区AI赋能平台
├── 📱 移动端
│   ├── 01-登录页
│   ├── 02-网格员首页
│   ├── 03-语音记录页
│   ├── 04-巡查任务详情
│   ├── 05-工单列表
│   ├── 06-工单详情
│   ├── 07-数据统计
│   └── 08-个人中心
│
├── 📲 小程序端
│   ├── 01-居民首页
│   ├── 02-在线报修
│   ├── 03-报修详情
│   ├── 04-信用查询
│   ├── 05-积分商城
│   └── 06-个人中心
│
└── 🖥️ 桌面端
    ├── 01-数据大屏
    ├── 02-工作台
    ├── 03-工单管理
    ├── 04-网格管理
    ├── 05-信用管理
    └── 06-系统设置
```

---

## 2. 设计稿查看方法

### 2.1 访问设计稿

1. **方式一：Figma 链接**
   - 打开浏览器访问设计稿链接（由设计师提供）
   - 使用 Figma 账号登录
   - 查看完整设计稿

2. **方式二：Figma Desktop**
   - 下载 Figma Desktop 客户端
   - 打开团队文件
   - 实时查看设计稿

### 2.2 设计稿标注

Figma 自动生成标注，开发时可查看：
- 尺寸：元素宽高、间距
- 颜色：RGB/HEX 色值
- 字体：字体族、字号、字重
- 圆角：圆角半径
- 阴影：阴影参数

---

## 3. 开发规范

### 3.1 命名规范

```css
/* 组件命名 */
.btn-primary          /* 主按钮 */
.btn-secondary        /* 次要按钮 */
.btn-voice            /* 语音按钮 */

.card                 /* 基础卡片 */
.card-data            /* 数据卡片 */
.card-task            /* 任务卡片 */

.input                /* 输入框 */
.textarea             /* 文本域 */

.nav                  /* 导航 */
.nav-top              /* 顶部导航 */
.nav-bottom           /* 底部导航 */

/* 页面命名 */
.page-login           /* 登录页 */
.page-home            /* 首页 */
.page-task-detail     /* 任务详情页 */

/* 状态命名 */
.active               /* 激活状态 */
.disabled             /* 禁用状态 */
.loading              /* 加载状态 */
.error                /* 错误状态 */
.success              /* 成功状态 */
```

### 3.2 文件结构

```
src/
├── assets/              # 静态资源
│   ├── images/          # 图片
│   ├── icons/           # 图标
│   └── fonts/           # 字体
│
├── components/          # 通用组件
│   ├── Button/          # 按钮
│   ├── Card/            # 卡片
│   ├── Input/           # 输入框
│   ├── Modal/           # 弹窗
│   ├── Toast/           # 提示
│   └── Loading/         # 加载
│
├── pages/               # 页面
│   ├── mobile/          # 移动端页面
│   ├── miniprogram/     # 小程序页面
│   └── desktop/         # 桌面端页面
│
├── styles/              # 样式
│   ├── variables.css    # 变量
│   ├── mixins.css       # 混入
│   ├── reset.css        # 重置
│   └── common.css       # 通用样式
│
├── utils/               # 工具函数
│   ├── request.js       # 请求
│   ├── storage.js       # 存储
│   └── validate.js      # 验证
│
└── api/                 # 接口
    ├── user.js          # 用户接口
    ├── task.js          # 任务接口
    └── order.js         # 工单接口
```

---

## 4. 组件库使用

### 4.1 按钮组件

```html
<!-- 主按钮 -->
<button class="btn-primary">提交</button>

<!-- 大按钮 -->
<button class="btn-primary btn-lg">大按钮</button>

<!-- 小按钮 -->
<button class="btn-primary btn-sm">小按钮</button>

<!-- 禁用状态 -->
<button class="btn-primary" disabled>禁用</button>

<!-- 加载状态 -->
<button class="btn-primary loading">
  <span class="spinner"></span>
  提交中
</button>
```

### 4.2 卡片组件

```html
<!-- 基础卡片 -->
<div class="card">
  <div class="card-header">
    <h3 class="card-title">卡片标题</h3>
  </div>
  <div class="card-body">
    卡片内容
  </div>
  <div class="card-footer">
    卡片底部
  </div>
</div>

<!-- 数据卡片 -->
<div class="card card-data">
  <div class="card-data-label">工单总数</div>
  <div class="card-data-value">156</div>
  <div class="card-data-trend up">
    <span>↑ 12%</span>
    <span>较上周</span>
  </div>
</div>
```

### 4.3 输入框组件

```html
<!-- 文本输入框 -->
<input type="text" class="input" placeholder="请输入内容">

<!-- 错误状态 -->
<input type="text" class="input input-error" placeholder="错误状态">

<!-- 成功状态 -->
<input type="text" class="input input-success" placeholder="成功状态">

<!-- 禁用状态 -->
<input type="text" class="input" disabled placeholder="禁用状态">
```

---

## 5. 颜色使用规范

### 5.1 CSS 变量

```css
:root {
  /* 主品牌色 */
  --color-primary: #1890FF;
  --color-primary-hover: #40A9FF;
  --color-primary-active: #096DD9;
  --color-primary-light: #E6F7FF;

  /* 辅助色 */
  --color-secondary: #0052CC;

  /* 功能色 */
  --color-success: #52C41A;
  --color-warning: #FAAD14;
  --color-error: #F5222D;
  --color-info: #1890FF;

  /* 文字色 */
  --color-text-primary: #262626;
  --color-text-secondary: #595959;
  --color-text-tertiary: #8C8C8C;

  /* 背景色 */
  --color-bg-white: #FFFFFF;
  --color-bg-gray: #F5F5F5;
}
```

### 5.2 使用示例

```css
/* 使用品牌色 */
.btn-primary {
  background: var(--color-primary);
  color: var(--color-text-white);
}

/* 使用文字色 */
.title {
  color: var(--color-text-primary);
}

.subtitle {
  color: var(--color-text-secondary);
}
```

---

## 6. 字体使用规范

### 6.1 字号变量

```css
:root {
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-md: 18px;
  --font-size-lg: 20px;
  --font-size-xl: 24px;
  --font-size-2xl: 30px;
}
```

### 6.2 使用示例

```css
/* 标题 */
.title {
  font-size: var(--font-size-xl);
  font-weight: 600;
}

/* 正文 */
.body {
  font-size: var(--font-size-base);
  line-height: 1.5;
}

/* 辅助文字 */
.helper-text {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
}
```

---

## 7. 间距使用规范

### 7.1 间距变量

```css
:root {
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;
  --spacing-12: 48px;
}
```

### 7.2 使用示例

```css
/* 组件内边距 */
.card {
  padding: var(--spacing-6);
}

/* 元素间距 */
.container {
  margin: var(--spacing-8) 0;
}

/* 列表项间距 */
.list-item {
  margin-bottom: var(--spacing-4);
}
```

---

## 8. 响应式设计

### 8.1 断点定义

```css
/* 移动端 */
@media (max-width: 575px) {
  /* 移动端样式 */
}

/* 平板端 */
@media (min-width: 576px) and (max-width: 991px) {
  /* 平板端样式 */
}

/* 桌面端 */
@media (min-width: 992px) {
  /* 桌面端样式 */
}
```

### 8.2 响应式示例

```css
/* 网格布局 */
.grid {
  display: grid;
  gap: var(--spacing-4);
}

/* 移动端：1列 */
@media (max-width: 575px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

/* 平板端：2列 */
@media (min-width: 576px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 桌面端：4列 */
@media (min-width: 992px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

---

## 9. 图标使用

### 9.1 图标格式

- 格式：SVG
- 尺寸：24x24px（标准）
- 线宽：2px
- 颜色：继承文字颜色

### 9.2 使用示例

```html
<!-- 内联 SVG -->
<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
</svg>

<!-- 图标组件 -->
<Icon name="home" size="24" color="#1890FF" />
```

---

## 10. 图片规范

### 10.1 图片格式

- 照片：JPG/WebP（高质量）
- 图标：SVG（矢量）
- Logo：SVG（矢量）
- Banner：JPG/WebP（大图）

### 10.2 图片尺寸

| 类型 | 移动端 | 桌面端 |
|------|--------|--------|
| Logo | 80x80px | 160x160px |
| Banner | 375x200px | 1920x400px |
| 头像 | 64x64px | 100x100px |
| 缩略图 | 100x100px | 200x200px |

### 10.3 图片压缩

- JPG 压缩率：80-85%
- WebP 压缩率：70-80%
- 最大文件大小：500KB（大图）、100KB（小图）

---

## 11. 动画规范

### 11.1 过渡时间

```css
/* 标准过渡 */
--transition-base: all 0.3s ease;

/* 快速过渡 */
--transition-fast: all 0.15s ease;

/* 慢速过渡 */
--transition-slow: all 0.5s ease;
```

### 11.2 使用示例

```css
/* 按钮悬停 */
.btn {
  transition: var(--transition-base);
}

.btn:hover {
  background: var(--color-primary-hover);
}

/* 卡片展开 */
.card-content {
  transition: height var(--transition-base);
}
```

---

## 12. 开发检查清单

### 12.1 视觉还原

- [ ] 颜色值正确
- [ ] 字号字重正确
- [ ] 间距尺寸正确
- [ ] 圆角半径正确
- [ ] 阴影效果正确
- [ ] 图标显示正确
- [ ] 图片尺寸正确

### 12.2 交互实现

- [ ] 按钮点击效果
- [ ] 输入框焦点状态
- [ ] 卡片悬停效果
- [ ] 加载动画
- [ ] 错误提示
- [ ] 成功提示

### 12.3 响应式适配

- [ ] 移动端布局正确
- [ ] 平板端布局正确
- [ ] 桌面端布局正确
- [ ] 触摸区域足够大
- [ ] 字体大小适配
- [ ] 图片尺寸适配

### 12.4 性能优化

- [ ] 图片压缩
- [ ] 代码压缩
- [ ] 懒加载
- [ ] 缓存策略
- [ ] 首屏加载速度

---

## 13. 设计评审

### 13.1 评审流程

1. **开发完成**
   - 开发者完成页面
   - 提交设计评审

2. **设计师评审**
   - 对比设计稿
   - 检查视觉效果
   - 检查交互细节

3. **反馈修改**
   - 列出问题清单
   - 开发者修改
   - 重新评审

4. **评审通过**
   - 确认无问题
   - 可以进入测试

### 13.2 常见问题

1. **颜色偏差**
   - 原因：色值输入错误
   - 解决：使用 CSS 变量

2. **间距不准**
   - 原因：硬编码尺寸
   - 解决：使用间距变量

3. **字体不统一**
   - 原因：字体族设置错误
   - 解决：使用字体变量

4. **圆角不一致**
   - 原因：圆角半径不同
   - 解决：使用圆角变量

---

## 14. 版本管理

### 14.1 设计稿版本

- 命名规范：v1.0.0（主版本.次版本.修订版本）
- 版本记录：
  - v1.0.0：初始版本
  - v1.0.1：修复bug
  - v1.1.0：新增功能
  - v2.0.0：重大更新

### 14.2 设计稿更新

1. **更新流程**
   - 设计师更新设计稿
   - 添加版本说明
   - 通知开发团队

2. **版本说明**
   - 更新内容
   - 影响范围
   - 注意事项

---

## 15. 协作工具

### 15.1 Figma 评论

- 使用评论功能标注问题
- @相关人员
- 跟踪问题解决

### 15.2 设计变更

- 标注变更内容
- 说明变更原因
- 影响范围评估

---

**文档版本**: v1.0
**更新日期**: 2026-01-12
**适用工具**: Figma

*本文档说明如何使用 Figma 设计稿进行开发协作，确保设计还原度。*
