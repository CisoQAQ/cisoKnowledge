// ============================================================
// 前端技术 / CSS  (id: css)
// 本文件存放「CSS」分类下的知识点。
// 新增内容时直接向下方数组追加对象即可，无需改动其它文件。
// ============================================================

export default [
  // ============ HTML ============
  // ============ CSS ============
  {
    id: 'css-selector',
    category: 'css',
    subcategory: 'css-basic',
    title: 'CSS 选择器',
    keywords: ['选择器', 'selector', 'class', 'id', '后代', '伪类', '伪元素'],
    summary: 'CSS 选择器用于定位要样式化的 HTML 元素，是 CSS 的核心基础。',
    content: `选择器决定了 CSS 规则应用到哪些元素上。

**基础选择器**：
- 元素选择器：\`p { }\`
- 类选择器：\`.class { }\`
- ID 选择器：\`#id { }\`
- 通配符：\`* { }\`

**组合选择器**：
- 后代选择器：\`div p { }\`（div 内所有 p）
- 子代选择器：\`div > p { }\`（直接子元素）
- 相邻兄弟：\`div + p { }\`
- 通用兄弟：\`div ~ p { }\`

**伪类选择器**：
- \`:hover\`、\`:focus\`、\`:active\`
- \`:first-child\`、\`:last-child\`、\`:nth-child(n)\`
- \`:not(selector)\`

**伪元素选择器**：
- \`::before\`、\`::after\`（需配合 content）
- \`::first-letter\`、\`::first-line\`

**选择器优先级**（从高到低）：
内联样式 > ID > 类/伪类/属性 > 元素/伪元素 > 通配符`,
    examples: `.btn { padding: 8px 16px; }
.btn:hover { background: #409eff; }
ul li:first-child { font-weight: bold; }
.card::before { content: ""; display: block; }`,
    related: ['css-box-model', 'css-specificity'],
  },
  {
    id: 'css-box-model',
    category: 'css',
    subcategory: 'css-basic',
    title: '盒模型',
    keywords: ['盒模型', 'box model', 'margin', 'padding', 'border', 'box-sizing'],
    summary: 'CSS 盒模型描述元素占据的空间，由 content、padding、border、margin 组成。',
    content: `每个 HTML 元素都可以看作一个矩形盒子，由四部分组成（从内到外）：

1. **content**：内容区域，宽高由 width/height 决定
2. **padding**：内边距，内容到边框的距离
3. **border**：边框
4. **margin**：外边距，元素到其他元素的距离

**两种盒模型**（通过 \`box-sizing\` 切换）：

- \`content-box\`（默认）：width/height 只包含 content，实际宽 = width + padding + border
- \`border-box\`：width/height 包含 content + padding + border，更符合直觉

**推荐**：全局设置 \`box-sizing: border-box\` 方便布局计算。

**margin 合并**：相邻块级元素的上下 margin 会发生合并，取较大值。`,
    examples: `* { box-sizing: border-box; }

.card {
  width: 200px;
  padding: 16px;
  border: 1px solid #ddd;
  margin: 20px;
  /* 实际占据宽度 = 200px（border-box 下 padding+border 包含在内） */
}`,
    related: ['css-selector', 'css-position'],
  },
  {
    id: 'css-position',
    category: 'css',
    subcategory: 'css-layout',
    title: '定位 position',
    keywords: ['定位', 'position', 'relative', 'absolute', 'fixed', 'sticky', 'z-index'],
    summary: 'position 属性控制元素的定位方式，是实现复杂布局的关键。',
    content: `\`position\` 属性有五个常用值：

1. **static**（默认）：正常文档流，top/left 等不生效。

2. **relative**：相对自身原位置偏移，仍占据原空间。常作为 absolute 的定位参照。

3. **absolute**：脱离文档流，相对于最近的**非 static 定位祖先**定位。若无则相对初始包含块。

4. **fixed**：脱离文档流，相对于**视口**定位，滚动时固定不动。

5. **sticky**：在滚动到阈值前为 relative，达到阈值后变为 fixed（如吸顶导航）。

**z-index**：控制定位元素的层叠顺序，值越大越靠上，仅对定位元素生效。`,
    examples: `.parent { position: relative; }
.child {
  position: absolute;
  top: 10px;
  right: 10px;
}
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
}`,
    related: ['css-box-model', 'css-flexbox'],
  },
  {
    id: 'css-flexbox',
    category: 'css',
    subcategory: 'css-layout',
    title: 'Flex 弹性布局',
    keywords: ['flex', '弹性布局', 'flexbox', 'justify-content', 'align-items'],
    summary: 'Flexbox 是一维布局模型，擅长处理单行/单列的对齐和分布。',
    content: `Flex 布局通过设置容器 \`display: flex\` 启用，分为**容器属性**和**项目属性**。

**容器属性**：
- \`flex-direction\`：主轴方向（row / column）
- \`justify-content\`：主轴对齐方式（flex-start / center / space-between / space-around）
- \`align-items\`：交叉轴对齐（flex-start / center / stretch / baseline）
- \`flex-wrap\`：是否换行（nowrap / wrap）

**项目属性**：
- \`flex-grow\`：放大比例（默认 0）
- \`flex-shrink\`：缩小比例（默认 1）
- \`flex-basis\`：初始大小
- \`flex\`：grow shrink basis 的简写
- \`align-self\`：单独设置项目对齐

**简写**：\`flex: 1\` 等同于 \`flex: 1 1 0\`，表示等比分配空间。`,
    examples: `.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.sidebar { width: 200px; }
.main { flex: 1; }`,
    related: ['css-grid', 'css-position'],
  },
  {
    id: 'css-grid',
    category: 'css',
    subcategory: 'css-layout',
    title: 'Grid 网格布局',
    keywords: ['grid', '网格', 'grid-template', 'grid-area', '二维布局'],
    summary: 'Grid 是二维布局模型，可以同时处理行和列，适合复杂整体布局。',
    content: `Grid 布局通过 \`display: grid\` 启用，是目前最强大的 CSS 布局方案。

**容器属性**：
- \`grid-template-columns\`：定义列，如 \`repeat(3, 1fr)\` 表示三列等宽
- \`grid-template-rows\`：定义行
- \`gap\`：网格间距
- \`grid-template-areas\`：通过命名区域定义布局

**项目属性**：
- \`grid-column: 1 / 3\`：跨列
- \`grid-row\`：跨行
- \`grid-area\`：使用命名区域

**单位 fr**：fraction（份数），按比例分配剩余空间。

**与 Flex 的区别**：Flex 是一维（行或列），Grid 是二维（行和列同时）。整体页面结构用 Grid，局部组件用 Flex。`,
    examples: `.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-rows: 60px 1fr 40px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }`,
    related: ['css-flexbox', 'css-position'],
  },
  {
    id: 'css-animation',
    category: 'css',
    subcategory: 'css-advanced',
    title: 'CSS 动画',
    keywords: ['动画', 'animation', 'transition', 'keyframes', 'transform'],
    summary: 'CSS 通过 transition 和 animation 实现动画效果，提升交互体验。',
    content: `CSS 动画主要有两种方式：

**1. transition（过渡）**
元素属性变化时平滑过渡，适合简单的状态变化。
- \`transition: property duration timing-function delay\`
- 示例：\`transition: all 0.3s ease\`

**2. animation（关键帧动画）**
通过 \`@keyframes\` 定义多帧动画，可循环、更复杂。
- \`animation: name duration timing-function iteration-count\`
- \`animation-fill-mode\`：控制动画前后状态
- \`animation-direction\`：方向（normal / reverse / alternate）

**transform（变换）**：
- \`translate()\`：位移
- \`scale()\`：缩放
- \`rotate()\`：旋转
- \`skew()\`：倾斜

**性能建议**：优先使用 \`transform\` 和 \`opacity\` 做动画，它们不触发重排，只触发合成层。`,
    examples: `.fade {
  transition: opacity 0.3s ease;
}
.fade:hover { opacity: 0.5; }

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.loader {
  animation: spin 1s linear infinite;
}`,
    related: ['css-position'],
  },
  {
    id: 'css-specificity',
    category: 'css',
    subcategory: 'css-basic',
    title: '选择器优先级',
    keywords: ['优先级', 'specificity', '权重', '!important', '层叠'],
    summary: '当多个规则作用于同一元素时，由选择器优先级决定哪个样式生效。',
    content: `CSS 优先级（Specificity）决定样式冲突时哪个规则胜出。

**权重计算**（从高到低）：
1. 内联样式 \`style=""\`：权重 1000
2. ID 选择器 \`#id\`：权重 0100
3. 类、伪类、属性选择器：权重 0010
4. 元素、伪元素选择器：权重 0001
5. 通配符 \`*\`：权重 0000

**比较规则**：从高位开始比较，高位大的胜出；相同则后面的覆盖前面的。

**!important**：会覆盖所有普通规则，但应尽量避免使用，优先通过提升选择器优先级解决。

**继承**：部分属性（如 color、font）会被子元素继承，但继承的优先级最低。`,
    examples: `/* 权重 0,1,0,1 */
#nav .item { color: red; }

/* 权重 0,0,1,1 */
.nav .item { color: blue; }

/* 最终红色，因为 ID 权重更高 */`,
    related: ['css-selector', 'css-box-model'],
  },
];
