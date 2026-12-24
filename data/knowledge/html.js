// ============================================================
// 前端技术 / HTML  (id: html)
// 本文件存放「HTML」分类下的知识点。
// 新增内容时直接向下方数组追加对象即可，无需改动其它文件。
// ============================================================

export default [
  // ============ HTML ============
  {
    id: 'html-semantic',
    category: 'html',
    subcategory: 'html-basic',
    title: '语义化标签',
    keywords: ['语义化', 'semantic', 'header', 'nav', 'main', 'article', 'section', 'footer'],
    summary: '使用具有含义的 HTML 标签来描述内容结构，提升可读性、可访问性和 SEO。',
    content: `语义化标签是指那些能够清晰描述其内容含义的 HTML 标签。使用语义化标签有以下好处：

1. **可访问性**：屏幕阅读器能更好地理解页面结构，帮助视障用户导航。
2. **SEO 优化**：搜索引擎更容易识别页面的主要内容和结构。
3. **代码可读性**：开发者能快速理解页面结构。

常见语义化标签：
- \`<header>\`：页面或区块的头部
- \`<nav>\`：导航链接
- \`<main>\`：页面主要内容
- \`<article>\`：独立的文章内容
- \`<section>\`：文档中的区段
- \`<aside>\`：侧边栏内容
- \`<footer>\`：页脚`,
    examples: `<header>
  <h1>网站标题</h1>
  <nav>
    <a href="/">首页</a>
    <a href="/about">关于</a>
  </nav>
</header>
<main>
  <article>
  
    <h2>文章标题</h2>
    <p>文章内容...</p>
  </article>
</main>
<footer>版权信息</footer>`,
    related: ['html-doctype', 'html-meta'],
  },
  {
    id: 'html-doctype',
    category: 'html',
    subcategory: 'html-basic',
    title: 'DOCTYPE 声明',
    keywords: ['doctype', '文档类型', '标准模式', '怪异模式', 'quirks'],
    summary: '<!DOCTYPE html> 声明文档类型，告诉浏览器以标准模式渲染页面。',
    content: `\`<!DOCTYPE html>\` 是 HTML5 的文档类型声明，必须放在 HTML 文档的第一行。

**作用**：
- 告诉浏览器当前文档使用 HTML5 规范
- 触发浏览器的**标准模式**（Standards Mode）渲染

如果省略 DOCTYPE，浏览器会进入**怪异模式**（Quirks Mode），按照旧版浏览器的非标准行为渲染，可能导致布局错乱。`,
    examples: `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <title>页面标题</title>
  </head>
  <body>页面内容</body>
</html>`,
    related: ['html-semantic', 'html-meta'],
  },
  {
    id: 'html-meta',
    category: 'html',
    subcategory: 'html-advanced',
    title: 'meta 标签',
    keywords: ['meta', '字符集', 'viewport', 'seo', '描述', 'keywords'],
    summary: 'meta 标签提供关于 HTML 文档的元数据，如字符集、视口、SEO 描述等。',
    content: `\`<meta>\` 标签位于 \`<head>\` 内，用于提供页面的元信息，不会显示在页面上。

**常用 meta 标签**：

1. **字符集声明**：
   \`<meta charset="UTF-8">\`

2. **视口设置**（移动端必备）：
   \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`

3. **SEO 相关**：
   - \`<meta name="description" content="页面描述">\`
   - \`<meta name="keywords" content="关键词1,关键词2">\`

4. **移动端主题色**：
   \`<meta name="theme-color" content="#4285f4">\`

5. **X-UA-Compatible**（IE 兼容）：
   \`<meta http-equiv="X-UA-Compatible" content="IE=edge">\``,
    examples: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="这是一个知识工具网站" />
  <meta name="keywords" content="前端,知识,查询" />
  <title>页面标题</title>
</head>`,
    related: ['html-doctype', 'html-semantic'],
  },
  {
    id: 'html-form',
    category: 'html',
    subcategory: 'html-form',
    title: '表单元素',
    keywords: ['form', '表单', 'input', 'label', 'select', 'textarea', '提交'],
    summary: 'HTML 表单用于收集用户输入，包含 input、select、textarea 等控件。',
    content: `表单是用户与网页交互的重要方式，通过 \`<form>\` 元素包裹各类输入控件。

**常用表单元素**：
- \`<input>\`：文本框、复选框、单选框、按钮等（通过 type 属性区分）
- \`<label>\`：为表单控件提供标签，提升可访问性
- \`<select>\` + \`<option>\`：下拉选择框
- \`<textarea>\`：多行文本输入
- \`<button>\`：按钮

**input 的 type 类型**：
text, password, email, number, checkbox, radio, file, date, submit, reset 等。

**表单属性**：
- \`action\`：表单提交的 URL
- \`method\`：提交方式（GET/POST）
- \`required\`：必填项
- \`placeholder\`：占位提示文字`,
    examples: `<form action="/submit" method="post">
  <label>
    用户名：
    <input type="text" name="username" required placeholder="请输入用户名" />
  </label>
  <label>
    密码：
    <input type="password" name="password" required />
  </label>
  <label>
    性别：
    <input type="radio" name="gender" value="male" /> 男
    <input type="radio" name="gender" value="female" /> 女
  </label>
  <button type="submit">提交</button>
</form>`,
    related: ['html-semantic'],
  },
];
