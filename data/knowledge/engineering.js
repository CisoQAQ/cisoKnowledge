// ============================================================
// 前端技术 / 前端工程化  (id: engineering)
// 本文件存放「前端工程化」分类下的知识点。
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
  // 推荐：批量修改
  // 或直接用 transform 做动画
  // 读取
  // 监听其他标签页的 storage 变化
  // ============ Vue ============
  // 解构需要 toRefs 保持响应式
  // 父组件
  // provide/inject
  // 父
  // 子
  // ============ 工程化 ============
  {
    id: 'eng-vite',
    category: 'engineering',
    subcategory: 'eng-build',
    title: 'Vite 构建工具',
    keywords: ['vite', '构建', 'esbuild', 'rollup', '开发服务器', 'HMR'],
    summary: 'Vite 利用浏览器原生 ESM 实现极速开发体验，生产环境用 Rollup 打包。',
    content: `**Vite 的核心优势**：

**开发环境**：
- 利用浏览器原生 ES Module，无需打包
- 按需编译，启动极快（毫秒级）
- 基于 esbuild 预构建依赖（Go 编写，速度极快）
- 热更新 HMR 只更新变更模块

**生产环境**：
- 使用 Rollup 打包
- 代码分割、Tree-shaking、压缩
- 支持多种输出格式

**与 Webpack 对比**：
- Webpack：先打包全部再启动开发服务器，项目越大越慢
- Vite：按需编译，启动时间与项目规模无关

**常用配置**：
- \`resolve.alias\`：路径别名
- \`server.proxy\`：开发代理
- \`build.rollupOptions\`：自定义 Rollup 配置`,
    examples: `// vite.config.js
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': '/src' }
  },
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
});`,
    related: ['eng-optimize'],
  },
  {
    id: 'eng-optimize',
    category: 'engineering',
    subcategory: 'eng-optimize',
    title: '前端性能优化',
    keywords: ['性能优化', '性能', '懒加载', '缓存', 'CDN', '压缩', '首屏'],
    summary: '前端性能优化从加载、渲染、运行三个层面入手，核心是减少请求、减小体积、加速渲染。',
    content: `**加载优化**：
- 代码分割（路由懒加载）
- 资源压缩（JS/CSS/图片）
- 图片优化（WebP、懒加载、响应式图片）
- 使用 CDN
- 合理使用浏览器缓存（强缓存、协商缓存）

**渲染优化**：
- 减少重排重绘
- 使用 transform/opacity 做动画
- 虚拟列表（长列表）
- 防抖节流
- 骨架屏减少白屏感知

**网络优化**：
- HTTP/2 多路复用
- 预加载 preload / 预获取 prefetch
- DNS 预解析

**运行时优化**：
- 避免内存泄漏
- Web Worker 处理耗时计算
- 合理使用 requestAnimationFrame

**监控指标**：
- FCP（首次内容绘制）
- LCP（最大内容绘制）
- CLS（累计布局偏移）
- TTI（可交互时间）`,
    examples: `// 路由懒加载
const routes = [
  { path: '/about', component: () => import('./About.vue') }
];

// 图片懒加载
<img data-src="image.jpg" loading="lazy" />

// 防抖
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}`,
    related: ['eng-vite', 'browser-reflow'],
  },
  {
    id: 'eng-npm',
    category: 'engineering',
    subcategory: 'eng-build',
    title: 'npm 与包管理',
    keywords: ['npm', 'package.json', '依赖', 'semver', '版本', 'lock'],
    summary: 'npm 是 Node.js 的包管理器，package.json 管理项目依赖和脚本。',
    content: `**package.json 关键字段**：
- \`name\`、\`version\`：包名和版本
- \`dependencies\`：生产依赖
- \`devDependencies\`：开发依赖
- \`scripts\`：脚本命令
- \`engines\`：Node 版本要求

**语义化版本 SemVer**：\`主版本.次版本.修订版本\`
- 主版本：不兼容的 API 修改
- 次版本：向下兼容的功能新增
- 修订版本：向下兼容的问题修复

**版本符号**：
- \`^1.2.3\`：>=1.2.3 且 <2.0.0
- \`~1.2.3\`：>=1.2.3 且 <1.3.0
- \`1.2.3\`：精确版本

**lock 文件**：
- \`package-lock.json\`（npm）或 \`pnpm-lock.yaml\`（pnpm）
- 锁定依赖的确切版本，保证团队安装一致`,
    examples: `// package.json 示例
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "vite": "^5.0.0"
  }
}`,
    related: ['eng-vite'],
  },
];
