// ============================================================
// 前端技术 / DOM 与浏览器  (id: dom)
// 本文件存放「DOM 与浏览器」分类下的知识点。
// 新增内容时直接向下方数组追加对象即可，无需改动其它文件。
// ============================================================

export default [
  // ============ HTML ============
  // ============ CSS ============
  // ============ JavaScript ============
  // obj = {}; // 报错`,
  // 外部无法直接访问 count`,
  // 异步操作
  // 输出顺序：1, 4, 3, 2
  // 解释：同步 1,4 → 微任务 3 → 宏任务 2`,
  // 浅拷贝
  // 深拷贝
  // ============ DOM ============
  {
    id: 'dom-selector',
    category: 'dom',
    subcategory: 'dom-api',
    title: 'DOM 选择器',
    keywords: ['dom', '选择器', 'querySelector', 'getElementById', 'getElementsBy'],
    summary: 'DOM 提供多种选择器方法获取元素，querySelector 是最灵活的通用方法。',
    content: `**获取元素的方法**：

- \`document.getElementById(id)\`：返回单个元素
- \`document.getElementsByTagName(tag)\`：返回 HTMLCollection（实时）
- \`document.getElementsByClassName(cls)\`：返回 HTMLCollection（实时）
- \`document.querySelector(selector)\`：返回第一个匹配元素
- \`document.querySelectorAll(selector)\`：返回 NodeList（静态）

**HTMLCollection vs NodeList**：
- HTMLCollection：实时集合，DOM 变化会自动更新，只有 for 循环可用
- NodeList：querySelectorAll 返回的是静态的，支持 forEach

**推荐**：优先使用 \`querySelector\` / \`querySelectorAll\`，CSS 选择器语法更灵活。`,
    examples: `const btn = document.querySelector('#submit');
const items = document.querySelectorAll('.item');
items.forEach(item => item.classList.add('active'));

const first = document.querySelector('ul li:first-child');`,
    related: ['dom-event', 'dom-manipulate'],
  },
  {
    id: 'dom-event',
    category: 'dom',
    subcategory: 'dom-event',
    title: '事件机制',
    keywords: ['事件', 'event', '冒泡', '捕获', '事件委托', 'addEventListener'],
    summary: 'DOM 事件流包含捕获、目标、冒泡三个阶段，事件委托利用冒泡优化性能。',
    content: `**事件流三阶段**：
1. **捕获阶段**：从 window 向下到目标元素
2. **目标阶段**：到达目标元素
3. **冒泡阶段**：从目标元素向上冒泡到 window

**addEventListener(event, handler, useCapture)**：
- 第三个参数为 true 时在捕获阶段触发，默认为 false（冒泡阶段）

**事件对象 event**：
- \`event.target\`：触发事件的元素
- \`event.currentTarget\`：绑定事件的元素
- \`event.stopPropagation()\`：阻止冒泡
- \`event.preventDefault()\`：阻止默认行为

**事件委托**：将子元素的事件绑定到父元素上，利用 event.target 判断。优点：减少事件绑定、动态元素也能响应。`,
    examples: `// 事件委托：给 ul 绑定一次，所有 li 都生效
const ul = document.querySelector('ul');
ul.addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    console.log('点击了:', e.target.textContent);
  }
});`,
    related: ['dom-selector', 'dom-manipulate'],
  },
  {
    id: 'dom-manipulate',
    category: 'dom',
    subcategory: 'dom-api',
    title: 'DOM 操作',
    keywords: ['dom', '操作', 'createElement', 'appendChild', 'innerHTML', 'textContent'],
    summary: 'DOM 操作包括创建、插入、删除、修改元素，注意性能和 XSS 安全。',
    content: `**创建元素**：
- \`document.createElement('div')\`

**插入元素**：
- \`parent.appendChild(child)\`
- \`parent.insertBefore(new, ref)\`
- \`parent.append(...nodes)\`（可多个，支持文本）
- \`element.insertAdjacentHTML(position, html)\`

**删除元素**：
- \`parent.removeChild(child)\`
- \`element.remove()\`

**修改内容**：
- \`element.textContent\`：纯文本（安全）
- \`element.innerHTML\`：HTML 内容（注意 XSS）

**修改属性/样式**：
- \`element.setAttribute / getAttribute\`
- \`element.classList.add/remove/toggle\`
- \`element.style.color = 'red'\`

**性能优化**：批量操作时使用 \`DocumentFragment\` 或先 \`display:none\` 再操作。`,
    examples: `const frag = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li');
  li.textContent = i;
  frag.appendChild(li);
}
ul.appendChild(frag); // 只触发一次回流`,
    related: ['dom-selector', 'browser-reflow'],
  },
  {
    id: 'browser-reflow',
    category: 'dom',
    subcategory: 'browser',
    title: '重排与重绘',
    keywords: ['重排', '重绘', 'reflow', 'repaint', '回流', '性能', '合成'],
    summary: '重排影响布局性能开销大，重绘只影响外观，合成层动画性能最优。',
    content: `**重排（Reflow/回流）**：
- 元素的几何属性（宽高、位置）改变，浏览器重新计算布局
- 开销大，应尽量避免

**重绘（Repaint）**：
- 元素外观改变（颜色、背景）但不影响布局
- 开销较小

**合成（Composite）**：
- 只改变 transform、opacity 等属性，不触发布局和绘制
- 性能最优，适合动画

**减少重排的方法**：
1. 批量修改样式（使用 class 或 cssText）
2. 离线操作：先 display:none，操作完再显示
3. 使用 DocumentFragment
4. 用 transform 替代 top/left 做动画
5. 对频繁重排的元素使用 position: absolute/fixed`,
    examples: `// 不推荐：每次循环触发重排
for (let i = 0; i < 100; i++) {
  el.style.left = i + 'px';
}

// 推荐：批量修改
el.style.cssText = 'left: 100px; top: 50px;';
// 或直接用 transform 做动画
el.style.transform = 'translateX(100px)';`,
    related: ['css-animation', 'dom-manipulate'],
  },
  {
    id: 'browser-storage',
    category: 'dom',
    subcategory: 'browser',
    title: '浏览器存储',
    keywords: ['存储', 'localStorage', 'sessionStorage', 'cookie', 'indexedDB', '缓存'],
    summary: '浏览器提供多种存储方式，区别在于容量、生命周期、同源策略。',
    content: `**常见存储方式对比**：

| 特性 | cookie | localStorage | sessionStorage | IndexedDB |
|------|--------|--------------|----------------|-----------|
| 容量 | ~4KB | ~5MB | ~5MB | 无限制 |
| 生命周期 | 可设过期 | 永久 | 标签页关闭 | 永久 |
| 与请求 | 自动携带 | 不携带 | 不携带 | 不携带 |
| 同源 | 是 | 是 | 是 | 是 |

**localStorage**：
- \`localStorage.setItem(key, value)\`
- \`localStorage.getItem(key)\`
- 只能存字符串，对象需 JSON.stringify

**sessionStorage**：
- 与 localStorage API 相同
- 数据在标签页关闭后清除

**IndexedDB**：
- 浏览器端的 NoSQL 数据库，存储大量结构化数据
- 异步 API，支持事务`,
    examples: `// 存储对象
const user = { name: 'Tom', age: 20 };
localStorage.setItem('user', JSON.stringify(user));

// 读取
const saved = JSON.parse(localStorage.getItem('user'));

// 监听其他标签页的 storage 变化
window.addEventListener('storage', e => {
  console.log(e.key, e.newValue);
});`,
    related: ['browser-reflow'],
  },
];
