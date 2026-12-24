// ============================================================
// 前端技术 / Vue 框架  (id: vue)
// 本文件存放「Vue 框架」分类下的知识点。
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
  {
    id: 'vue-reactive',
    category: 'vue',
    subcategory: 'vue-reactive',
    title: '响应式原理',
    keywords: ['响应式', 'reactive', 'ref', 'proxy', '依赖收集', '发布订阅'],
    summary: 'Vue 3 使用 Proxy 实现响应式，通过依赖收集和派发更新实现数据驱动视图。',
    content: `**Vue 3 响应式核心**：基于 ES6 \`Proxy\`。

**基本流程**：
1. **初始化**：用 Proxy 包装数据对象，拦截 get/set
2. **依赖收集**：模板渲染时访问属性，触发 get，将当前 effect 收集为依赖
3. **派发更新**：属性被修改时，触发 set，通知所有依赖的 effect 重新执行

**ref vs reactive**：
- \`ref\`：用于基本类型和对象，内部用类包装（.value 访问）
- \`reactive\`：用于对象，直接返回 Proxy，不能直接赋值整个对象

**Vue 2 vs Vue 3**：
- Vue 2 用 Object.defineProperty，无法监听新增/删除属性、数组索引
- Vue 3 用 Proxy，全面支持，但不兼容 IE`,
    examples: `import { ref, reactive, watchEffect } from 'vue';

const count = ref(0);
const state = reactive({ name: 'Vue' });

watchEffect(() => {
  console.log(count.value, state.name);
});

count.value++;       // 触发更新
state.name = 'Vue3'; // 触发更新`,
    related: ['vue-ref', 'vue-lifecycle'],
  },
  {
    id: 'vue-ref',
    category: 'vue',
    subcategory: 'vue-composition',
    title: 'ref 与 reactive',
    keywords: ['ref', 'reactive', '响应式', 'toRefs', 'toRef', '组合式'],
    summary: 'ref 用于基本类型和对象，reactive 用于对象，组合式 API 的核心响应式 API。',
    content: `**ref**：
- 可包装任意类型（基本类型和对象）
- 访问和修改需通过 \`.value\`
- 模板中自动解包，无需 .value
- 对象类型内部用 reactive 包装

**reactive**：
- 只能包装对象类型
- 直接访问属性，无需 .value
- 解构会丢失响应式，需用 \`toRefs\`

**toRefs / toRef**：
- \`toRefs(obj)\`：将 reactive 对象的每个属性转为 ref
- \`toRef(obj, key)\`：单个属性转 ref

**shallowRef / shallowReactive**：
- 浅层响应式，只监听第一层，性能优化用

**注意**：reactive 直接重新赋值整个对象会丢失响应式，应用 Object.assign 或用 ref。`,
    examples: `import { ref, reactive, toRefs } from 'vue';

const count = ref(0);
const state = reactive({ name: 'Vue', age: 3 });

// 解构需要 toRefs 保持响应式
const { name, age } = toRefs(state);

function update() {
  count.value++;
  state.age++;
}`,
    related: ['vue-reactive', 'vue-computed'],
  },
  {
    id: 'vue-computed',
    category: 'vue',
    subcategory: 'vue-composition',
    title: 'computed 与 watch',
    keywords: ['computed', 'watch', '计算属性', '侦听器', '缓存', 'watchEffect'],
    summary: 'computed 用于派生值且有缓存，watch 用于监听变化执行副作用。',
    content: `**computed（计算属性）**：
- 基于响应式数据计算新值
- 有缓存，依赖不变时不重新计算
- 默认只读，可设 get/set
- 必须有返回值

**watch（侦听器）**：
- 监听数据源变化，执行回调
- 可获取新旧值
- 支持 \`immediate\`（立即执行）、\`deep\`（深度监听）
- 无返回值，用于副作用（请求、操作 DOM 等）

**watchEffect**：
- 自动收集依赖，依赖变化时重新执行
- 不需要指定监听源
- 立即执行一次

**选择**：
- 需要计算派生值 → computed
- 需要在数据变化时执行操作 → watch
- 自动追踪依赖执行副作用 → watchEffect`,
    examples: `import { ref, computed, watch, watchEffect } from 'vue';

const firstName = ref('张');
const lastName = ref('三');

const fullName = computed(() => firstName.value + lastName.value);

watch(fullName, (newVal, oldVal) => {
  console.log('姓名变化:', newVal);
});

watchEffect(() => {
  console.log('当前姓名:', fullName.value);
});`,
    related: ['vue-ref', 'vue-lifecycle'],
  },
  {
    id: 'vue-lifecycle',
    category: 'vue',
    subcategory: 'vue-basic',
    title: '生命周期钩子',
    keywords: ['生命周期', 'lifecycle', 'onMounted', 'onCreated', 'onUnmounted'],
    summary: 'Vue 组件从创建到销毁有一系列生命周期钩子，可在特定阶段执行逻辑。',
    content: `**组合式 API 生命周期钩子**（在 setup 中使用）：

| 钩子 | 调用时机 |
|------|----------|
| \`onBeforeMount\` | 挂载前 |
| \`onMounted\` | 挂载后，可访问 DOM |
| \`onBeforeUpdate\` | 更新前 |
| \`onUpdated\` | 更新后 |
| \`onBeforeUnmount\` | 卸载前，清理副作用 |
| \`onUnmounted\` | 卸载后 |

**常用场景**：
- \`onMounted\`：获取 DOM、发起请求、初始化第三方库
- \`onBeforeUnmount\`：清除定时器、取消事件监听、取消请求

**与选项式 API 对应**：
- created → setup 本身
- mounted → onMounted
- beforeDestroy → onBeforeUnmount`,
    examples: `import { ref, onMounted, onBeforeUnmount } from 'vue';

export default {
  setup() {
    const data = ref(null);
    let timer = null;

    onMounted(() => {
      fetch('/api/data').then(r => r.json()).then(d => data.value = d);
      timer = setInterval(() => console.log('tick'), 1000);
    });

    onBeforeUnmount(() => {
      clearInterval(timer);
    });

    return { data };
  }
};`,
    related: ['vue-ref', 'vue-reactive'],
  },
  {
    id: 'vue-component',
    category: 'vue',
    subcategory: 'vue-basic',
    title: '组件通信',
    keywords: ['组件通信', 'props', 'emit', 'provide', 'inject', 'v-model', 'pinia'],
    summary: 'Vue 组件间通信方式包括 props/emit、v-model、provide/inject、Pinia 等。',
    content: `**常见通信方式**：

**1. 父子通信**：
- 父 → 子：\`props\`
- 子 → 父：\`emit\` 触发事件

**2. v-model（双向绑定）**：
- 本质是 props + emit 的语法糖
- 默认 props 名为 modelValue，事件名为 update:modelValue

**3. provide / inject（跨层级）**：
- 父组件 provide 数据，后代组件 inject 接收
- 适合跨多层级传递，避免 props 逐层传递

**4. Pinia（全局状态）**：
- 适合复杂的全局状态管理
- 替代 Vuex，更简洁，支持 TypeScript

**5. 事件总线 / mitt**：
- 任意组件间通信
- Vue 3 移除了 \$on/\$off，需用 mitt 等库`,
    examples: `// 子组件
const props = defineProps(['modelValue']);
const emit = defineEmits(['update:modelValue']);
emit('update:modelValue', newValue);

// 父组件
<Child v-model="value" />

// provide/inject
// 父
provide('theme', 'dark');
// 子
const theme = inject('theme');`,
    related: ['vue-ref', 'vue-lifecycle'],
  },
];
