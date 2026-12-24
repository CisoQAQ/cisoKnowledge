// ============================================================
// 知识库分类树（目录结构）
// 新增分类时，在对应层级的 children 数组中追加即可。
// ============================================================

export const categories = [
  {
    id: 'frontend',
    name: '前端技术',
    icon: '💻',
    description: '构建用户界面的核心技术栈',
    children: [
      {
        id: 'html',
        name: 'HTML',
        icon: '🏗️',
        description: '超文本标记语言，网页的骨架',
        children: [
          { id: 'html-basic', name: '基础概念' },
          { id: 'html-form', name: '表单与交互' },
          { id: 'html-advanced', name: '进阶与规范' },
        ],
      },
      {
        id: 'css',
        name: 'CSS',
        icon: '🎨',
        description: '层叠样式表，网页的外观',
        children: [
          { id: 'css-basic', name: '基础与盒模型' },
          { id: 'css-layout', name: '布局' },
          { id: 'css-advanced', name: '动画与进阶' },
        ],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        icon: '⚡',
        description: '网页的行为与逻辑',
        children: [
          { id: 'js-basic', name: '语法基础' },
          { id: 'js-advanced', name: '核心进阶' },
          { id: 'js-async', name: '异步编程' },
        ],
      },
      {
        id: 'dom',
        name: 'DOM 与浏览器',
        icon: '🌐',
        description: '文档对象模型与浏览器机制',
        children: [
          { id: 'dom-api', name: 'DOM 操作' },
          { id: 'dom-event', name: '事件机制' },
          { id: 'browser', name: '浏览器原理' },
        ],
      },
      {
        id: 'vue',
        name: 'Vue 框架',
        icon: '💚',
        description: '渐进式 JavaScript 框架',
        children: [
          { id: 'vue-basic', name: '基础' },
          { id: 'vue-reactive', name: '响应式原理' },
          { id: 'vue-composition', name: '组合式 API' },
        ],
      },
      {
        id: 'engineering',
        name: '前端工程化',
        icon: '🛠️',
        description: '构建、部署与协作',
        children: [
          { id: 'eng-build', name: '构建工具' },
          { id: 'eng-optimize', name: '性能优化' },
        ],
      },
    ],
  },
  {
    id: 'backend',
    name: '后端技术',
    icon: '⚙️',
    description: '服务端开发、API 设计与业务逻辑',
    children: [
      {
        id: 'nodejs',
        name: 'Node.js',
        icon: '🟢',
        description: '基于 Chrome V8 的 JavaScript 运行时',
        children: [
          { id: 'node-basic', name: '入门与模块' },
          { id: 'node-express', name: 'Express 框架' },
          { id: 'node-stream', name: '流与异步' },
        ],
      },
      {
        id: 'api',
        name: 'API 设计',
        icon: '🔗',
        description: 'RESTful、GraphQL 与接口规范',
        children: [
          { id: 'api-rest', name: 'RESTful 设计' },
          { id: 'api-graphql', name: 'GraphQL' },
        ],
      },
      {
        id: 'auth',
        name: '认证与授权',
        icon: '🔐',
        description: '登录、权限控制与安全验证',
        children: [
          { id: 'auth-jwt', name: 'JWT' },
          { id: 'auth-oauth', name: 'OAuth2' },
          { id: 'auth-session', name: 'Session' },
        ],
      },
      {
        id: 'mq',
        name: '消息队列',
        icon: '📨',
        description: '异步通信与系统解耦',
        children: [
          { id: 'mq-kafka', name: 'Kafka' },
          { id: 'mq-rabbitmq', name: 'RabbitMQ' },
        ],
      },
    ],
  },
  {
    id: 'database',
    name: '数据库',
    icon: '🗄️',
    description: '数据存储、查询与优化',
    children: [
      {
        id: 'mysql',
        name: 'MySQL',
        icon: '🐬',
        description: '最流行的开源关系型数据库',
        children: [
          { id: 'mysql-basic', name: 'SQL 基础' },
          { id: 'mysql-index', name: '索引与优化' },
          { id: 'mysql-transaction', name: '事务与锁' },
        ],
      },
      {
        id: 'redis',
        name: 'Redis',
        icon: '🔴',
        description: '高性能内存数据库',
        children: [
          { id: 'redis-basic', name: '数据结构' },
          { id: 'redis-cache', name: '缓存策略' },
          { id: 'redis-persist', name: '持久化' },
        ],
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        icon: '🍃',
        description: '文档型 NoSQL 数据库',
        children: [
          { id: 'mongo-basic', name: '基础操作' },
          { id: 'mongo-aggregate', name: '聚合管道' },
        ],
      },
    ],
  },
  {
    id: 'network',
    name: '网络技术',
    icon: '🌐',
    description: 'HTTP、TCP/IP 与网络安全',
    children: [
      {
        id: 'http',
        name: 'HTTP 协议',
        icon: '📡',
        description: 'Web 应用的基础通信协议',
        children: [
          { id: 'http-basic', name: '请求与响应' },
          { id: 'http-cors', name: '跨域 CORS' },
          { id: 'http-cache', name: '缓存机制' },
          { id: 'http-http2', name: 'HTTP/2 与 HTTP/3' },
        ],
      },
      {
        id: 'tcp',
        name: 'TCP/IP',
        icon: '🔌',
        description: '传输层与网络层协议',
        children: [
          { id: 'tcp-basic', name: 'TCP 三次握手' },
          { id: 'tcp-udp', name: 'TCP vs UDP' },
        ],
      },
      {
        id: 'security',
        name: '网络安全',
        icon: '🛡️',
        description: 'HTTPS、加密与常见攻击防护',
        children: [
          { id: 'sec-https', name: 'HTTPS 与 TLS' },
          { id: 'sec-xss', name: 'XSS 与 CSRF 防护' },
        ],
      },
    ],
  },
  {
    id: 'git',
    name: '版本控制',
    icon: '🔀',
    description: 'Git 与团队协作流程',
    children: [
      {
        id: 'git-basics',
        name: 'Git 基础',
        icon: '📦',
        description: '仓库、暂存区与提交',
        children: [
          { id: 'git-command', name: '常用命令' },
          { id: 'git-remote', name: '远程仓库' },
        ],
      },
      {
        id: 'git-advanced',
        name: '分支与合并',
        icon: '🌿',
        description: '分支策略、冲突解决与协作',
        children: [
          { id: 'git-merge', name: '合并与变基' },
          { id: 'git-workflow', name: '工作流规范' },
        ],
      },
    ],
  },
  {
    id: 'devops',
    name: 'DevOps',
    icon: '🐳',
    description: '容器化、CI/CD 与云原生',
    children: [
      {
        id: 'docker',
        name: 'Docker',
        icon: '🐳',
        description: '容器化部署标准',
        children: [
          { id: 'docker-basic', name: '镜像与容器' },
          { id: 'docker-compose', name: 'Compose 编排' },
        ],
      },
      {
        id: 'cicd',
        name: 'CI/CD',
        icon: '🚀',
        description: '持续集成与持续部署',
        children: [
          { id: 'cicd-basic', name: '流水线基础' },
          { id: 'cicd-github', name: 'GitHub Actions' },
        ],
      },
      {
        id: 'k8s',
        name: 'Kubernetes',
        icon: '☸️',
        description: '容器编排与微服务管理',
        children: [{ id: 'k8s-basic', name: '核心概念' }],
      },
    ],
  },
];
