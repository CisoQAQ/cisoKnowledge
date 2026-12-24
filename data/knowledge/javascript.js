// ============================================================
// 前端技术 / JavaScript  (id: javascript)
// 本文件存放「JavaScript」分类下的知识点。
// 新增内容时直接向下方数组追加对象即可，无需改动其它文件。
// ============================================================

export default [
  // ============ HTML ============
  // ============ CSS ============
  // ============ JavaScript ============
  {
    id: 'js-let-const',
    category: 'javascript',
    subcategory: 'js-basic',
    title: 'let、const 与 var',
    keywords: ['let', 'const', 'var', '变量声明', '作用域', '提升', '块级作用域'],
    summary: 'ES6 引入 let/const 替代 var，提供块级作用域，避免变量提升和重复声明问题。',
    content: `JavaScript 有三种变量声明方式：

**var（ES5）**：
- 函数作用域
- 存在变量提升（声明提升到函数顶部，值为 undefined）
- 可重复声明
- 全局声明会挂载到 window 上

**let（ES6）**：
- 块级作用域（{} 内有效）
- 暂时性死区（TDZ）：声明前访问报 ReferenceError
- 不可重复声明
- 不挂载到 window

**const（ES6）**：
- 与 let 相同，但声明时必须初始化，且不可重新赋值
- 注意：const 保证的是**引用不可变**，对象内部属性仍可修改

**推荐**：默认使用 const，需要重新赋值时用 let，不再使用 var。`,
    examples: `function demo() {
  console.log(a); // undefined（变量提升）
  var a = 1;

  console.log(b); // ReferenceError（暂时性死区）
  let b = 2;
}

const obj = { name: 'a' };
obj.name = 'b'; // 允许，引用未变
// obj = {}; // 报错`,
    related: ['js-scope', 'js-hoisting'],
  },
  {
    id: 'js-scope',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: '作用域与作用域链',
    keywords: ['作用域', 'scope', '作用域链', '闭包', '词法作用域'],
    summary: '作用域是变量的可访问范围，作用域链决定了变量查找的顺序。',
    content: `**作用域（Scope）**：变量和函数的可访问范围。

JavaScript 采用**词法作用域**（静态作用域），作用域在代码编写时就确定，而非运行时。

**作用域类型**：
- 全局作用域：最外层，整个程序可访问
- 函数作用域：函数内部声明的变量
- 块级作用域：{} 内（let/const）

**作用域链**：当访问一个变量时，JS 引擎会从当前作用域开始，沿作用域链向上查找，直到全局作用域。找到则使用，找不到报错。

**闭包**：函数可以访问其定义时所在作用域的变量，即使函数在外部执行。闭包是作用域链的自然结果。`,
    examples: `function outer() {
  const x = 10;
  function inner() {
    console.log(x); // 沿作用域链找到 outer 的 x
  }
  return inner;
}
const fn = outer();
fn(); // 10 —— 闭包：inner 仍能访问 x`,
    related: ['js-closure', 'js-let-const'],
  },
  {
    id: 'js-closure',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: '闭包',
    keywords: ['闭包', 'closure', '作用域', '内存泄漏', '私有变量'],
    summary: '闭包是指有权访问另一个函数作用域中变量的函数，常用于数据私有化和模块化。',
    content: `**闭包（Closure）**：函数与其词法环境的组合，使得内部函数可以访问外部函数的变量。

**形成条件**：
1. 函数嵌套
2. 内部函数引用外部函数的变量
3. 内部函数在外部被调用

**常见用途**：
- **数据私有化**：模拟私有变量
- **函数柯里化**：固定部分参数
- **回调与事件处理**：保留上下文
- **模块化**：IIFE + 闭包

**注意事项**：闭包会使外部函数的变量不被垃圾回收，过度使用可能导致内存泄漏。`,
    examples: `function createCounter() {
  let count = 0; // 私有变量
  return {
    increment() { count++; return count; },
    getCount() { return count; }
  };
}
const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.getCount();  // 2
// 外部无法直接访问 count`,
    related: ['js-scope', 'js-this'],
  },
  {
    id: 'js-this',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: 'this 指向',
    keywords: ['this', '指向', 'call', 'apply', 'bind', '箭头函数'],
    summary: 'this 的指向取决于函数的调用方式，箭头函数则继承外层作用域的 this。',
    content: `\`this\` 的指向**在调用时**确定，与定义位置无关（箭头函数除外）。

**四种绑定规则**（优先级从高到低）：

1. **new 绑定**：\`new Foo()\`，this 指向新创建的对象
2. **显式绑定**：\`call/apply/bind\` 指定 this
3. **隐式绑定**：\`obj.foo()\`，this 指向 obj
4. **默认绑定**：\`foo()\` 直接调用，非严格模式下 this 为 window，严格模式为 undefined

**箭头函数**：
- 没有自己的 this，继承外层作用域的 this
- call/apply/bind 无法改变箭头函数的 this
- 适合用于回调函数，避免 this 丢失`,
    examples: `const obj = {
  name: 'obj',
  say() { console.log(this.name); }
};
obj.say();        // 'obj'（隐式绑定）

const fn = obj.say;
fn();             // undefined（默认绑定，严格模式报错）

const arrow = () => console.log(this);
arrow.call({a:1}); // this 不变（箭头函数）`,
    related: ['js-closure', 'js-prototype'],
  },
  {
    id: 'js-prototype',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: '原型与原型链',
    keywords: ['原型', 'prototype', '__proto__', '原型链', '继承', 'constructor'],
    summary: 'JavaScript 通过原型链实现继承，每个对象都有 __proto__ 指向其原型。',
    content: `**原型（Prototype）**：JavaScript 实现继承的核心机制。

**关键概念**：
- 每个函数都有一个 \`prototype\` 属性（原型对象）
- 每个对象都有一个 \`__proto__\` 属性，指向构造函数的 \`prototype\`
- 原型对象的 \`constructor\` 指回构造函数

**原型链**：访问对象属性时，若自身没有，沿 \`__proto__\` 向上查找，直到 \`Object.prototype.__proto__ === null\`。

**instanceof 原理**：判断构造函数的 prototype 是否在对象的原型链上。

**ES6 class**：class 是原型继承的语法糖，本质仍是基于原型。`,
    examples: `function Person(name) { this.name = name; }
Person.prototype.say = function() { console.log(this.name); };

const p = new Person('Tom');
p.say(); // 'Tom'

p.__proto__ === Person.prototype;     // true
Person.prototype.__proto__ === Object.prototype; // true`,
    related: ['js-this', 'js-class'],
  },
  {
    id: 'js-class',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: 'ES6 class 类',
    keywords: ['class', '类', 'extends', 'super', '继承', '静态方法'],
    summary: 'ES6 class 是原型继承的语法糖，提供更清晰的面向对象写法。',
    content: `\`class\` 是 ES6 引入的语法糖，本质仍是基于原型的继承。

**基本语法**：
- \`constructor\`：构造方法，new 时自动调用
- 方法定义在 prototype 上
- \`static\`：静态方法，挂在类本身，实例不可访问

**继承 extends**：
- \`extends\` 继承父类
- \`super()\` 调用父类构造函数（必须在使用 this 前调用）
- \`super.method()\` 调用父类方法

**注意**：class 不会变量提升，必须先声明后使用。`,
    examples: `class Animal {
  constructor(name) { this.name = name; }
  static info() { return '动物'; }
  say() { console.log(this.name); }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
}

const d = new Dog('旺财', '柴犬');
d.say(); // 旺财`,
    related: ['js-prototype', 'js-this'],
  },
  {
    id: 'js-promise',
    category: 'javascript',
    subcategory: 'js-async',
    title: 'Promise',
    keywords: ['promise', '异步', 'async', 'await', 'then', 'catch', 'resolve'],
    summary: 'Promise 是异步编程的解决方案，避免回调地狱，支持链式调用。',
    content: `**Promise**：表示一个异步操作的最终完成或失败。

**三种状态**：
- pending（进行中）
- fulfilled（已成功）
- rejected（已失败）
状态一旦改变就不可逆。

**基本用法**：
\`\`\`js
const p = new Promise((resolve, reject) => {
  // 异步操作
  if (成功) resolve(value);
  else reject(error);
});
p.then(value => {}).catch(err => {});
\`\`\`

**静态方法**：
- \`Promise.all([...])\`：全部成功才成功，任一失败即失败
- \`Promise.race([...])\`：第一个完成的决定结果
- \`Promise.allSettled([...])\`：全部完成后返回所有结果
- \`Promise.resolve() / reject()\`

**async/await**：Promise 的语法糖，使异步代码看起来像同步。`,
    examples: `async function fetchData() {
  try {
    const res = await fetch('/api/data');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error(err);
  }
}`,
    related: ['js-async', 'js-event-loop'],
  },
  {
    id: 'js-event-loop',
    category: 'javascript',
    subcategory: 'js-async',
    title: '事件循环 Event Loop',
    keywords: ['事件循环', 'event loop', '宏任务', '微任务', '宏任务队列', '微任务队列'],
    summary: '事件循环是 JavaScript 异步执行的机制，区分宏任务和微任务。',
    content: `JavaScript 是单线程语言，通过**事件循环（Event Loop）**实现异步。

**任务分类**：
- **宏任务（macrotask）**：script 整体、setTimeout、setInterval、I/O、UI 渲染
- **微任务（microtask）**：Promise.then/catch/finally、process.nextTick、queueMicrotask

**执行顺序**：
1. 执行当前宏任务中的同步代码
2. 执行所有微任务（清空微任务队列）
3. 执行下一个宏任务
4. 重复 2-3

**关键**：每执行完一个宏任务，都会清空所有微任务，再进入下一个宏任务。`,
    examples: `console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 输出顺序：1, 4, 3, 2
// 解释：同步 1,4 → 微任务 3 → 宏任务 2`,
    related: ['js-promise', 'js-async'],
  },
  {
    id: 'js-async',
    category: 'javascript',
    subcategory: 'js-async',
    title: 'async/await',
    keywords: ['async', 'await', '异步', 'promise', 'try catch'],
    summary: 'async/await 是 Promise 的语法糖，让异步代码以同步方式书写。',
    content: `**async 函数**：
- 函数前加 \`async\` 关键字
- 返回值始终是 Promise
- 内部 return 的值会被 Promise.resolve 包裹

**await**：
- 只能在 async 函数内使用
- 暂停函数执行，等待 Promise 完成
- 若 Promise 成功，返回 resolve 的值
- 若 Promise 失败，抛出异常，需用 try/catch 捕获

**错误处理**：
- try/catch 捕获单个 await 的错误
- Promise.all 配合 try/catch 处理并发
- 也可以用 .catch() 链式处理`,
    examples: `async function loadUser() {
  try {
    const [user, posts] = await Promise.all([
      fetch('/user').then(r => r.json()),
      fetch('/posts').then(r => r.json())
    ]);
    return { user, posts };
  } catch (err) {
    console.error('加载失败', err);
  }
}`,
    related: ['js-promise', 'js-event-loop'],
  },
  {
    id: 'js-deep-clone',
    category: 'javascript',
    subcategory: 'js-advanced',
    title: '深拷贝与浅拷贝',
    keywords: ['深拷贝', '浅拷贝', 'deep clone', 'shallow', '引用类型', 'structuredClone'],
    summary: '浅拷贝只复制第一层，深拷贝递归复制所有层级；引用类型拷贝需注意共享问题。',
    content: `**浅拷贝**：只复制对象的第一层属性，嵌套对象仍共享引用。
- 方式：\`Object.assign({}, obj)\`、展开运算符 \`{...obj}\`

**深拷贝**：递归复制所有层级，完全独立。
- 方式1：\`JSON.parse(JSON.stringify(obj))\`
  - 缺点：无法处理函数、undefined、Symbol、循环引用
- 方式2：\`structuredClone(obj)\`（现代浏览器原生支持）
  - 支持循环引用，但不支持函数
- 方式3：手写递归实现

**赋值 vs 拷贝**：
- 直接赋值 \`b = a\`：b 和 a 指向同一对象
- 浅拷贝：第一层独立，深层共享
- 深拷贝：完全独立`,
    examples: `const obj = { a: 1, nested: { b: 2 } };

// 浅拷贝
const shallow = { ...obj };
shallow.nested.b = 99;
console.log(obj.nested.b); // 99（共享）

// 深拷贝
const deep = structuredClone(obj);
deep.nested.b = 100;
console.log(obj.nested.b); // 99（独立）`,
    related: ['js-let-const'],
  },
  // ============ 面试高频 ============
  // ============ JS 基础与类型 ============
  {
    id: 'interview-hoisting-tdz',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '变量提升与暂时性死区（TDZ）',
    keywords: ['变量提升', 'hoisting', '暂时性死区', 'TDZ', 'let', 'const', 'function'],
    summary: 'var/function 声明会被提升；let/const 也提升但存在暂时性死区，声明前访问报 ReferenceError。',
    content: `**变量提升（Hoisting）**：JS 引擎在编译阶段把变量和函数声明提升到作用域顶部。

- \`var\`：声明提升，初始化为 \`undefined\`，可在声明前访问（值为 undefined）。
- \`function\` 声明：整体提升（函数体也提升），可在声明前调用。
- \`let / const\`：声明同样被提升，但**未初始化**，从作用域顶部到声明行之间称为**暂时性死区（TDZ）**，访问会抛 \`ReferenceError\`。
- 函数表达式（\`const fn = () => {}\`）遵循变量提升规则，不是函数提升。

**经典坑**：\`for (var i...) { setTimeout(() => console.log(i)) }\` 输出同一个最终值，改用 \`let\`（每次迭代生成新绑定）或闭包解决。`,
    examples: `console.log(a); // undefined（var 提升）
var a = 1;

console.log(b); // ReferenceError（TDZ）
let b = 2;

foo(); // 'ok'（函数声明整体提升）
function foo() { console.log('ok'); }`,
    related: ['interview-scope-closure', 'js-let-const'],
  },
  {
    id: 'interview-type-check',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '数据类型与类型判断',
    keywords: ['数据类型', 'typeof', 'instanceof', 'toString', '类型判断', '原始类型', '引用类型'],
    summary: '7 种原始类型 + Object；typeof 判原始、instanceof 判原型链、Object.prototype.toString 精准判所有。',
    content: `**8 种数据类型**：Undefined、Null、Boolean、Number、String、Symbol、BigInt、Object（前 7 种为原始类型）。

**判断方式**：
1. \`typeof\`：返回字符串，适合原始类型；但 \`typeof null === 'object'\`（历史遗留 bug），\`typeof function === 'function'\`。
2. \`instanceof\`：判断构造函数的 \`prototype\` 是否在对象原型链上；无法判断原始类型，跨 iframe 失效。
3. \`Object.prototype.toString.call(x)\`：返回 \`[object Xxx]\`，最精准，可区分 Array/Date/RegExp/Map 等。
4. \`Array.isArray(x)\`：专门判断数组。

**手写通用类型判断**：
\`\`\`js
function getType(x) {
  return Object.prototype.toString.call(x).slice(8, -1).toLowerCase();
}
getType([]);   // 'array'
getType(null); // 'null'
\`\`\``,
    examples: `typeof 1n;            // 'bigint'
typeof Symbol();      // 'symbol'
[] instanceof Array;  // true
Object.prototype.toString.call(new Date()); // '[object Date]'`,
    related: ['interview-implicit-conversion', 'js-prototype'],
  },
  {
    id: 'interview-implicit-conversion',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '隐式类型转换与 == / ===',
    keywords: ['隐式转换', '==', '===', 'NaN', '真值', '假值', 'toPrimitive'],
    summary: '== 会触发隐式转换，=== 严格相等；转换遵循 toPrimitive / toNumber / toBoolean 规则。',
    content: `**假值（falsy）**：\`false, 0, -0, 0n, '', null, undefined, NaN\`，其余均为真值。

**== 隐式转换规则**（高频考点）：
1. 类型相同直接比较。
2. \`null == undefined\` 为 \`true\`（且与其它都不等）。
3. 原始类型之间转 Number 再比：\`'1' == 1 → true\`、\`true == 1 → true\`。
4. 对象与原始类型比：对象先 \`ToPrimitive\`（依次调用 \`Symbol.toPrimitive\` → \`valueOf\` → \`toString\`）再比。

**经典题**：
- \`[] == ![]\` → \`![]\` 是 false，\`[] == false\` → \`[]\` 转原始为 \`''\`，\`'' == false\` → 都转 0 → \`true\`。
- \`{} + []\` 结果是 0（\`{}\` 被当成语句块），而 \`[] + {}\` 是 \`'[object Object]'\`。

**NaN**：唯一不等于自身的值，用 \`Number.isNaN(x)\` 判断。`,
    examples: `console.log([] == ![]);        // true
console.log(null == undefined); // true
console.log(NaN === NaN);      // false
console.log('1' == 1);         // true`,
    related: ['interview-type-check', 'interview-this'],
  },

  // ============ 作用域 / 闭包 / this / 原型 ============
  {
    id: 'interview-scope-closure',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '作用域、闭包与内存泄漏',
    keywords: ['作用域', '闭包', 'closure', '词法作用域', '内存泄漏', '私有变量'],
    summary: '闭包让函数访问定义时的词法环境；常用于私有化、柯里化，但需防止引用不释放导致内存泄漏。',
    content: `**词法作用域**：作用域在代码书写时确定，函数执行时沿作用域链向上查找变量。

**闭包形成条件**：函数嵌套 + 内部函数引用外部变量 + 内部函数在外部被调用。

**典型用途**：
- 数据私有化（模拟私有变量/方法）
- 函数柯里化、偏函数
- 回调中保留上下文
- 模块化（IIFE / ES Module）

**内存泄漏风险**：闭包会持有外部函数活动对象，若闭包被长期引用（如全局事件、定时器未清理），外部变量无法被 GC。常见泄漏场景：未清理的定时器/监听器、意外的全局变量、DOM 引用、控制台引用。排查可用 Chrome Memory 的 heap snapshot。`,
    examples: `function createCache() {
  const store = {};
  return {
    get(k) { return store[k]; },
    set(k, v) { store[k] = v; },
  };
}
const cache = createCache();
cache.set('a', 1);
cache.get('a'); // 1（store 对外不可见）`,
    related: ['js-closure', 'js-scope', 'interview-hoisting-tdz'],
  },
  {
    id: 'interview-this',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'this 指向与箭头函数',
    keywords: ['this', 'call', 'apply', 'bind', '箭头函数', 'new', '严格模式'],
    summary: 'this 在调用时确定；优先级 new > 显式 > 隐式 > 默认；箭头函数没有自己的 this。',
    content: `\`this\` 在**函数调用时**绑定（箭头函数除外），优先级从高到低：

1. **new 绑定**：\`new Foo()\`，this 指向新实例。
2. **显式绑定**：\`call / apply / bind\` 指定 this（\`bind\` 可柯里化且只生效一次）。
3. **隐式绑定**：\`obj.foo()\`，this 指向 obj。
4. **默认绑定**：独立调用 \`foo()\`，非严格模式指向 window，严格模式为 undefined。

**箭头函数**：
- 无自己的 \`this / arguments / super\`，继承外层词法作用域的 this。
- \`call/apply/bind\` 无法改变其 this，也不能被 \`new\` 调用。
- 适合回调（如 setTimeout、数组方法），避免 this 丢失；但不适合作为对象方法或构造函数。`,
    examples: `const obj = {
  name: 'obj',
  say() { return this.name; },
  arrow: () => this.name, // this 指向外层（非 obj）
};
obj.say();          // 'obj'
const s = obj.say; s(); // undefined（默认绑定）

function Person(name) { this.name = name; }
const p = new Person('Tom'); // this -> p`,
    related: ['js-this', 'interview-call-apply-bind', 'interview-scope-closure'],
  },
  {
    id: 'interview-call-apply-bind',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'call / apply / bind 的区别与实现',
    keywords: ['call', 'apply', 'bind', '手写', 'this', '柯里化'],
    summary: 'call/apply 立即执行并传参（数组 vs 列表），bind 返回新函数；常考手写实现。',
    content: `**区别**：
- \`fn.call(thisArg, a, b, c)\`：立即执行，参数逐个传。
- \`fn.apply(thisArg, [a, b, c])\`：立即执行，参数以数组/类数组传。
- \`fn.bind(thisArg, a, b)\`：返回绑定 this 和部分参数的**新函数**，后续可继续传参（柯里化）。

**手写 call**（核心：把函数挂到目标对象上调用，再删除）：
\`\`\`js
Function.prototype.myCall = function (ctx, ...args) {
  ctx = ctx == null ? globalThis : Object(ctx);
  const key = Symbol();
  ctx[key] = this;
  const res = ctx[key](...args);
  delete ctx[key];
  return res;
};
\`\`\`
**手写 bind**：需处理被 \`new\` 调用的情况（new 优先级高于 bind，此时 this 失效）。`,
    examples: `function sum(a, b) { return a + b; }
sum.call(null, 1, 2);   // 3
sum.apply(null, [1, 2]);// 3
const add1 = sum.bind(null, 1);
add1(2); // 3`,
    related: ['interview-this', 'interview-curry'],
  },
  {
    id: 'interview-prototype-new',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '原型链与 new 的执行过程',
    keywords: ['原型', '原型链', 'prototype', '__proto__', 'new', 'constructor', 'instanceof'],
    summary: '对象沿 __proto__ 向上查找形成原型链；new 会创建对象、绑定原型、执行构造、返回对象。',
    content: `**核心关系**：
- 每个函数有 \`prototype\`（原型对象），其 \`constructor\` 指回函数。
- 每个对象有 \`__proto__\`，指向其构造函数的 \`prototype\`。
- 原型链末端：\`Object.prototype.__proto__ === null\`。

**new 的过程**：
1. 创建一个新对象。
2. 将新对象的 \`__proto__\` 指向构造函数的 \`prototype\`。
3. 把构造函数的 this 绑定到新对象并执行。
4. 若构造函数返回对象则返回该对象，否则返回新对象。

**instanceof 原理**：判断 \`构造函数.prototype\` 是否在对象的原型链上。

**手写 new**：
\`\`\`js
function myNew(Fn, ...args) {
  const obj = Object.create(Fn.prototype);
  const res = Fn.apply(obj, args);
  return res instanceof Object ? res : obj;
}
\`\`\``,
    examples: `function Animal(name) { this.name = name; }
Animal.prototype.say = function () { return this.name; };
const a = new Animal('cat');
a.__proto__ === Animal.prototype;          // true
Animal.prototype.__proto__ === Object.prototype; // true
a instanceof Animal;                       // true`,
    related: ['js-prototype', 'interview-inheritance', 'interview-call-apply-bind'],
  },
  {
    id: 'interview-inheritance',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '继承的多种实现方式',
    keywords: ['继承', '原型链继承', '构造函数继承', '组合继承', '寄生组合继承', 'extends', 'class'],
    summary: '从原型链继承到寄生组合继承，再到 ES6 class extends；寄生组合继承是最理想的 ES5 方案。',
    content: `常见继承方式演进：

1. **原型链继承**：子原型 = 父实例。问题：父类引用属性被所有实例共享，无法传参。
2. **构造函数继承**：子类构造中 \`Parent.call(this)\`。问题：方法无法复用，不在原型上。
3. **组合继承**：原型链 + 构造函数。问题：父类构造被调用两次。
4. **寄生组合继承**（最优 ES5 方案）：
\`\`\`js
function inherit(Child, Parent) {
  const proto = Object.create(Parent.prototype);
  proto.constructor = Child;
  Child.prototype = proto;
}
\`\`\`
5. **ES6 class extends**：语法糖，本质仍是原型继承；\`super()\` 必须在使用 this 前调用，支持静态成员继承。

**class 继承与 ES5 的差异**：class 内部默认严格模式、不可重复声明、不会变量提升；子类必须调用 super 才能使用 this。`,
    examples: `class Parent {
  constructor(name) { this.name = name; }
  say() { return this.name; }
}
class Child extends Parent {
  constructor(name, age) {
    super(name);
    this.age = age;
  }
}
const c = new Child('Tom', 18);
c.say(); // 'Tom'`,
    related: ['interview-prototype-new', 'js-class', 'js-prototype'],
  },

  // ============ 异步 / 事件循环 ============
  {
    id: 'interview-event-loop',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '事件循环（浏览器与 Node）',
    keywords: ['事件循环', 'event loop', '宏任务', '微任务', 'macroTask', 'microTask', 'nextTick'],
    summary: '同步代码 → 清空微任务 → 渲染 → 下一个宏任务；Node 还分阶段（timers/poll/check 等）。',
    content: `**浏览器事件循环**：
- **宏任务**：script、setTimeout/setInterval、I/O、UI 渲染、postMessage、MessageChannel。
- **微任务**：Promise.then/catch/finally、queueMicrotask、MutationObserver。
- 执行顺序：执行当前宏任务的同步代码 → 清空所有微任务 →（必要时）渲染 → 取下一个宏任务。

**Node 事件循环（libuv 六阶段）**：timers → pending callbacks → idle/prepare → poll → check → close callbacks。
- \`process.nextTick\` 优先级高于 Promise 微任务，在每个阶段切换前清空。
- Node 11+ 已与浏览器对齐：每执行一个宏任务后立即清空微任务。

**高频输出题**：先同步、再微任务、后宏任务；微任务中产生的微任务会继续在本轮清空。`,
    examples: `console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => {
  console.log(3);
  Promise.resolve().then(() => console.log(4));
});
console.log(5);
// 输出：1 5 3 4 2`,
    related: ['js-event-loop', 'interview-promise', 'interview-async-await'],
  },
  {
    id: 'interview-promise',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Promise 静态方法与手写 Promise',
    keywords: ['Promise', 'all', 'any', 'race', 'allSettled', '手写', 'resolve', 'reject'],
    summary: 'all 全部成功、any 任一成功、race 最快者、allSettled 全完成；手写 Promise 是高频手撕题。',
    content: `**四种组合方法对比**：
- \`Promise.all\`：全成功才成功（返回结果数组），任一失败即整体失败。
- \`Promise.allSettled\`：等待全部完成，返回每项状态（fulfilled/rejected），永不 reject。
- \`Promise.race\`：第一个 settle（成功或失败）的决定结果。
- \`Promise.any\`：第一个成功的决定结果；全部失败才 reject（AggregateError）。

**手写 Promise 核心要点**：
1. 三种状态 pending/fulfilled/rejected，状态不可逆。
2. 构造函数接收 executor，立即执行。
3. then 支持链式调用（返回新 Promise），处理值穿透（\`.then\` 非函数时透传）。
4. 异步：用队列保存 then 回调，在 resolve/reject 时异步清空。
5. 捕获 executor 异常。

**并发控制**：用 \`Promise.all\` + 分批实现并发数限制（如 p-limit 思路）。`,
    examples: `// 限制并发数
async function pool(tasks, limit) {
  const executing = [];
  const results = [];
  for (const task of tasks) {
    const p = Promise.resolve().then(task);
    results.push(p);
    const e = p.then(() => executing.splice(executing.indexOf(e), 1));
    executing.push(e);
    if (executing.length >= limit) await Promise.race(executing);
  }
  return Promise.all(results);
}`,
    related: ['js-promise', 'interview-async-await', 'interview-event-loop'],
  },
  {
    id: 'interview-async-await',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'async/await 原理与错误处理',
    keywords: ['async', 'await', 'Generator', '协程', '错误处理', 'try catch', 'Promise'],
    summary: 'async/await 是 Generator + Promise 的语法糖；错误用 try/catch 或 catch 捕获，注意并发写法。',
    content: `**本质**：\`async\` 函数是 \`Generator + Promise\` 的自动执行器语法糖，await 让出执行权，等待 Promise 完成后恢复。

**特点**：
- async 函数总返回 Promise，return 值被 \`Promise.resolve\` 包裹。
- await 只能在 async 内使用（顶层可用 Top-level await，见相关条目）。
- await 串行会阻塞：多个独立请求应 \`Promise.all\` 并发。

**错误处理**：
- try/catch 捕获 await 异常。
- \`await promise.catch(err => ...)\` 单条兜底。
- 并发：\`Promise.all\` 任一失败会整体 reject，可用 \`allSettled\` 或 \`.catch\` 包装每项避免被中断。

**循环中的 await**：\`for...of\` 串行；要并发用 \`Promise.all(arr.map(...))\`；forEach 内 await 不会等待（回调不是 async 上下文）。`,
    examples: `async function load() {
  // 并发而非串行
  const [a, b] = await Promise.all([
    fetch('/a').then(r => r.json()).catch(() => null),
    fetch('/b').then(r => r.json()).catch(() => null),
  ]);
  return { a, b };
}`,
    related: ['interview-promise', 'interview-event-loop', 'interview-top-await'],
  },

  // ============ 手写高频 ============
  {
    id: 'interview-debounce-throttle',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '防抖与节流',
    keywords: ['防抖', 'debounce', '节流', 'throttle', '手写', '性能优化', '滚动', '搜索'],
    summary: '防抖：连续触发只执行最后一次；节流：固定间隔执行一次；均用于降低高频事件触发频率。',
    content: `**防抖（debounce）**：在事件停止触发 n 毫秒后执行，期间再次触发则重新计时。适用：搜索输入、窗口 resize。

**节流（throttle）**：固定时间间隔内只执行一次。适用：滚动加载、按钮防连点、鼠标移动。

**实现要点**：
- 防抖：定时器，每次 clear 再 set；支持立即执行（leading）与非立即（trailing）。
- 节流：时间戳版（首次立即触发，尾次不触发）或定时器版（首次延迟，尾次触发），两者结合可首尾都触发。
- 两者都要注意 this 与参数透传、取消方法（cancel）。`,
    examples: `function debounce(fn, wait = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
function throttle(fn, wait = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= wait) { last = now; fn.apply(this, args); }
  };
}`,
    related: ['interview-curry', 'interview-raf'],
  },
  {
    id: 'interview-curry',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '函数柯里化与偏函数',
    keywords: ['柯里化', 'curry', '偏函数', 'partial', '函数式编程', '闭包'],
    summary: '柯里化把多参函数转为一系列单参函数；利用闭包收集参数，参数齐时执行。',
    content: `**柯里化（Currying）**：\`f(a, b, c) → f(a)(b)(c)\`，参数收集够了才执行。
**偏函数（Partial）**：固定部分参数，返回接收剩余参数的新函数（\`bind\` 就是偏函数应用）。

**应用场景**：参数复用、延迟执行、函数式组合。

**手写 curry**：
\`\`\`js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}
const add = (a, b, c) => a + b + c;
curry(add)(1)(2)(3); // 6
\`\`\`
扩展：支持占位符 \`_\`，或参数长度不定的 curry（重写 toString/valueOf 隐式执行）。`,
    examples: `const add3 = curry((a, b, c) => a + b + c);
console.log(add3(1)(2, 3)); // 6
console.log(add3(1, 2)(3)); // 6`,
    related: ['interview-scope-closure', 'interview-call-apply-bind'],
  },
  {
    id: 'interview-deep-clone',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '深拷贝与循环引用处理',
    keywords: ['深拷贝', '浅拷贝', 'structuredClone', '循环引用', 'JSON', '手写'],
    summary: 'structuredClone 原生支持循环引用；JSON 方案丢失函数/undefined；手写需用 WeakMap 处理循环引用。',
    content: `**浅拷贝**：只复制首层，嵌套对象共享引用（\`Object.assign\`、展开运算符）。
**深拷贝**：递归复制所有层级。

**方案对比**：
1. \`JSON.parse(JSON.stringify(obj))\`：简单，但丢失 \`undefined/function/Symbol\`，不支持循环引用，Date 变字符串。
2. \`structuredClone(obj)\`（现代浏览器/Node 17+）：原生支持循环引用、Date/Map/Set/ArrayBuffer；不支持函数。
3. **手写递归**：用 \`WeakMap\` 缓存已拷贝对象解决循环引用，区分数组/普通对象，递归值。

**手写要点**：
- 先处理原始类型直接返回。
- 查 WeakMap，命中则返回缓存（破循环）。
- 根据 constructor 创建目标容器（保持类型如 Date/RegExp）。
- 遍历可枚举属性递归赋值。`,
    examples: `function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (map.has(obj)) return map.get(obj);
  const clone = Array.isArray(obj) ? [] : {};
  map.set(obj, clone);
  for (const k in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, k)) {
      clone[k] = deepClone(obj[k], map);
    }
  }
  return clone;
}`,
    related: ['js-deep-clone', 'interview-type-check'],
  },

  // ============ ES6+ / 新特性 ============
  {
    id: 'interview-destructuring-rest',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '解构赋值、展开运算符与剩余参数',
    keywords: ['解构', 'destructuring', '展开运算符', 'spread', '剩余参数', 'rest', '默认值'],
    summary: '解构从数组/对象提取值；... 作展开（可迭代/对象）或剩余参数；支持默认值与嵌套。',
    content: `**数组解构**：\`const [a, , b = 0] = [1, 2, 3]\`；可交换变量 \`[a, b] = [b, a]\`；可与迭代器配合。
**对象解构**：\`const { name: n, age = 18 } = obj\`，重命名 + 默认值。
**嵌套解构**：\`const { a: { b } } = obj\`。

**展开运算符 \`...\`**：
- 数组/字符串等可迭代对象展开：\`[...arr, 4]\`、\`Math.max(...arr)\`。
- 对象展开（浅拷贝）：\`{ ...obj, x: 1 }\`，后者覆盖前者。
- 函数调用传参：\`fn(...args)\`。

**剩余参数 \`...args\`**：收集函数多余参数为真数组（取代 arguments）。与展开运算符语法相同但位置/语义不同：剩余参数在声明时收集，展开在调用/字面量时散开。

**注意**：对象展开只复制可枚举自有属性，且是浅拷贝。`,
    examples: `const user = { name: 'Tom', age: 20 };
const { name, age = 18 } = user; // name='Tom' age=20

const arr1 = [1, 2], arr2 = [3, 4];
const merged = [...arr1, ...arr2]; // [1,2,3,4]

function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }`,
    related: ['interview-optional-chaining', 'interview-logical-assignment'],
  },
  {
    id: 'interview-optional-chaining',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '可选链 ?. 与空值合并 ??',
    keywords: ['可选链', 'optional chaining', '空值合并', 'nullish coalescing', '??', '?.'],
    summary: '?. 短路访问避免空引用报错；?? 仅在左侧为 null/undefined 时取右侧（与 || 不同）。',
    content: `**可选链 \`?.\`**（ES2020）：访问可能为 null/undefined 的属性链，短路返回 undefined，不抛错。
- 支持属性、方法、动态属性：\`obj?.a?.b\`、\`obj?.method?.()\`、\`obj?.[key]\`。
- 不能用于赋值左侧：\`obj?.a = 1\` 非法。

**空值合并 \`??\`**（ES2020）：仅当左侧为 \`null\` 或 \`undefined\` 时返回右侧。
- 与 \`||\` 区别：\`||\` 遇任意假值（0/''/false）都取右；\`??\` 只判空。
\`\`\`js
const count = 0;
count || 10;  // 10（0 被当假值）
count ?? 10;  // 0 （0 非空，保留）
\`\`\`
**注意**：\`??\` 不能与 \`||\`/\`&&\` 混用而不加括号（语法限制，明确优先级）。`,
    examples: `const user = { profile: null };
console.log(user?.profile?.name); // undefined（不报错）

const cfg = { port: 0 };
const port = cfg.port ?? 8080; // 0（保留 0）
const host = cfg.host ?? 'localhost'; // 'localhost'`,
    related: ['interview-logical-assignment', 'interview-destructuring-rest'],
  },
  {
    id: 'interview-logical-assignment',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '逻辑赋值运算符（??= &&= ||=）',
    keywords: ['逻辑赋值', '??=', '&&=', '||=', 'ES2021', '新特性'],
    summary: '??= 空值赋值、||= 假值赋值、&&= 真值赋值；简化“条件再赋值”写法。',
    content: `ES2021 引入三个逻辑赋值运算符，把逻辑运算与赋值合并：

- \`a ??= b\`：等价于 \`a ?? (a = b)\`，仅当 a 为 null/undefined 时赋值（用于给缺省字段补默认值，不会覆盖 0/''/false）。
- \`a ||= b\`：等价于 \`a || (a = b)\`，a 为假值时赋值。
- \`a &&= b\`：等价于 \`a && (a = b)\`，a 为真值时赋值。

**典型场景**：给对象可选字段兜底，又不覆盖合法假值：
\`\`\`js
const user = { name: '', age: 0 };
user.name ??= '匿名'; // '' 保留（非空）
user.age ??= 18;      // 0 保留
user.nickname ||= '游客'; // 给缺失/空字段补值
\`\`\``,
    examples: `let a = 0, b, c = 5;
a ||= 10; // 10（0 假）
b ??= 20; // 20（undefined）
c &&= 30; // 30（5 真）`,
    related: ['interview-optional-chaining', 'interview-implicit-conversion'],
  },
  {
    id: 'interview-array-new-methods',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '数组新方法（at / findLast / toReversed / with 等）',
    keywords: ['Array.at', 'findLast', 'toReversed', 'toSorted', 'toSpliced', 'with', 'ES2022', 'ES2023'],
    summary: 'ES2022/2023 新增：at 负索引、findLast 从后查找、to* 返回新数组不改原数组、with 改值返回副本。',
    content: `**ES2022**：
- \`Array.prototype.at(index)\`：支持负索引，\`arr.at(-1)\` 取末尾（比 \`arr[arr.length-1]\` 简洁），同样适用于字符串/TypedArray。

**ES2023（不改原数组的副本方法，便于不可变更新/函数式）**：
- \`toReversed()\`：返回反转副本（对应 reverse）。
- \`toSorted(compareFn)\`：返回排序副本（对应 sort）。
- \`toSpliced(start, count, ...items)\`：返回拼接副本（对应 splice）。
- \`with(index, value)\`：返回将 index 位置替换为 value 的副本（对应 \`arr[i] = v\`）。

- \`findLast(fn)\` / \`findLastIndex(fn)\`：从后往前查找第一个满足条件的元素/索引。

这些“变更方法的不可变版本”非常适合 React/Vue 的状态更新与时间旅行调试。`,
    examples: `const arr = [1, 2, 3];
arr.at(-1);           // 3
arr.toReversed();     // [3,2,1]，原 arr 不变
arr.with(0, 99);      // [99,2,3]
[1,2,3,4].findLast(x => x % 2 === 0); // 4`,
    related: ['interview-object-new-methods', 'interview-destructuring-rest'],
  },
  {
    id: 'interview-object-new-methods',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Object.hasOwn / Object.groupBy / Map.groupBy',
    keywords: ['hasOwn', 'groupBy', 'Object.groupBy', 'Map.groupBy', 'ES2022', 'ES2024'],
    summary: 'Object.hasOwn 安全判自有属性；Object.groupBy/Map.groupBy（ES2024）按回调分组，后者 key 可为任意类型。',
    content: `**Object.hasOwn(obj, prop)**（ES2022）：推荐替代 \`obj.hasOwnProperty(prop)\`。
- 更安全：不受对象重写 \`hasOwnProperty\` 影响，也能处理 \`Object.create(null)\` 的无原型对象。
\`\`\`js
const o = Object.create(null);
o.hasOwnProperty('a'); // 报错（无原型方法）
Object.hasOwn(o, 'a'); // false（安全）
\`\`\`

**Object.groupBy / Map.groupBy**（ES2024）：
- \`Object.groupBy(items, fn)\`：返回普通对象，按 fn 返回值分组（key 会被转字符串）。
- \`Map.groupBy(items, fn)\`：返回 Map，key 保留原始类型（可用对象/数字作 key）。
- 与 lodash groupBy 类似但原生，且不修改原数组。`,
    examples: `const list = [
  { type: 'food', name: 'apple' },
  { type: 'food', name: 'rice' },
  { type: 'drink', name: 'tea' },
];
Object.groupBy(list, x => x.type);
// { food: [...], drink: [...] }`,
    related: ['interview-array-new-methods', 'interview-map-set'],
  },
  {
    id: 'interview-top-await',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '顶层 await 与 import.meta',
    keywords: ['顶层await', 'top-level await', 'import.meta', 'import.meta.url', 'ESM', '动态导入'],
    summary: 'ES2022 支持模块顶层直接 await；import.meta 提供当前模块元信息（如 URL），可用于资源路径解析。',
    content: `**顶层 await（Top-level await，ES2022）**：在模块顶层（非 async 函数内）可直接使用 \`await\`。
- 只能在 **ES Module** 中使用（CommonJS 不支持）。
- 会阻塞当前模块执行，但不阻塞其父模块的并行加载（现代打包器支持）。
- 适用：模块初始化时读取配置、动态加载依赖、资源探测。

\`\`\`js
// config.js
const cfg = await fetch('/api/config').then(r => r.json());
export default cfg;
\`\`\`

**import.meta**：对象，包含当前模块的元信息，浏览器/Node 中至少有：
- \`import.meta.url\`：当前模块的绝对 URL（如 \`file:///...\` 或 \`https://...\`）。
- 常用于拼接资源路径：Node 中 \`fileURLToPath(import.meta.url)\` 得到 \`__dirname\` 替代；浏览器中用 \`new URL('./img.png', import.meta.url)\`。
- 还有 \`import.meta.env\`（Vite 注入）、\`import.meta.glob\` 等工具扩展。`,
    examples: `import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const __dirname = dirname(fileURLToPath(import.meta.url));
const data = await import(join(__dirname, 'data.js'));`,
    related: ['interview-modules', 'interview-async-await'],
  },
  {
    id: 'interview-class-fields',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '类字段：私有字段 #、静态初始化块',
    keywords: ['类字段', '私有字段', '#', 'static', '静态初始化块', 'class fields', 'ES2022'],
    summary: 'ES2022 类字段：实例字段可在类体顶层声明；# 开头为真正私有；static {} 静态初始化块。',
    content: `**实例字段（ES2022 标准化）**：可在类体顶层声明实例属性（不必在 constructor 里赋值），带默认值，所有实例共享定义：
\`\`\`js
class Counter {
  count = 0;        // 实例字段
  #step = 1;        // 私有字段
}
\`\`\`

**私有字段 \`#name\`**：真正的语法级私有（区别于下划线约定），外部访问报 SyntaxError；子类不能访问也不能重名声明。私有字段必须在类中先声明再使用。

**私有方法/访问器**：\`#method() {}\`、\`get #x() {}\`。

**静态初始化块 \`static {}\`**：在类定义时执行一次，可访问私有静态成员，用于复杂的静态初始化逻辑（比静态字段赋值更灵活）。
\`\`\`js
class Config {
  static base;
  static { this.base = loadFromEnv(); }
}
\`\`\``,
    examples: `class BankAccount {
  #balance = 0;
  deposit(v) { this.#balance += v; }
  get balance() { return this.#balance; }
}
const acc = new BankAccount();
acc.deposit(100);
acc.balance;   // 100
// acc.#balance; // 语法错误：私有字段不可外部访问`,
    related: ['js-class', 'interview-prototype-new'],
  },

  // ============ 集合 / Proxy / 迭代器 / 模块化 ============
  {
    id: 'interview-map-set',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Map / Set / WeakMap / WeakSet',
    keywords: ['Map', 'Set', 'WeakMap', 'WeakSet', '集合', '弱引用', '缓存'],
    summary: 'Map 任意键保序、Set 去重；Weak* 键为对象且弱引用不阻止 GC，适合缓存/元数据。',
    content: `**Map**：键可为任意类型（包括对象），保持插入顺序，\`size\` 取长度，迭代方便。与对象相比：键类型不受限、无原型污染、保序、易遍历。

**Set**：成员唯一（用 SameValueZero 判断，\`NaN === NaN\`），常用于数组去重 \`[...new Set(arr)]\`。

**WeakMap**：
- 键只能是对象（Symbol 除外），键是**弱引用**：键对象无其它引用时可被 GC，对应条目自动消失。
- 不可枚举、无 size、无 clear（防止拿到内部状态）。
- 用途：给对象附加私有数据/元数据（如 Vue3 响应式的 targetMap、DOM 元素相关缓存），不阻碍对象回收。

**WeakSet**：同理，成员只能是对象且弱引用，常用于“标记某对象是否属于某集合”（如检测循环引用）。`,
    examples: `const map = new Map();
const key = { id: 1 };
map.set(key, 'value');
map.get(key); // 'value'

const unique = [...new Set([1, 2, 2, 3])]; // [1,2,3]

const wm = new WeakMap();
wm.set(document.body, { clicks: 0 }); // DOM 移除后可被回收`,
    related: ['interview-deep-clone', 'interview-proxy'],
  },
  {
    id: 'interview-proxy',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Proxy 与 Reflect（Vue3 响应式基础）',
    keywords: ['Proxy', 'Reflect', '代理', '拦截', '响应式', 'Vue3', 'defineProperty'],
    summary: 'Proxy 拦截对象的 13 种操作，Reflect 提供对应默认行为；Vue3 用它替代 defineProperty 实现响应式。',
    content: `**Proxy**：在目标对象前架设一层代理，可拦截 get/set/has/deleteProperty/ownKeys/apply/construct 等 13 种操作。
\`\`\`js
const p = new Proxy(target, {
  get(obj, key, receiver) { return Reflect.get(obj, key, receiver); },
  set(obj, key, val, receiver) { return Reflect.set(obj, key, val, receiver); },
});
\`\`\`

**Reflect**：与 Proxy 拦截器一一对应的静态方法集合，提供操作对象的默认行为（如 \`Reflect.get/set/has\`），返回值更规范（set 返回 boolean），并能正确处理 receiver（保证 getter 中 this 指向代理）。

**相比 Object.defineProperty 的优势（Vue3 为何换用 Proxy）**：
1. 可拦截整个对象（含新增属性、删除属性），无需遍历 + 递归初始化。
2. 支持数组索引/length 变化、Map/Set 等集合。
3. 懒代理：仅在访问到嵌套对象时才递归代理，性能更好。
**局限**：无法 polyfill（IE 不支持），代理数组的某些内置方法需特殊处理。`,
    examples: `const obj = { a: 1 };
const p = new Proxy(obj, {
  get(o, k) { console.log('get', k); return o[k]; },
  set(o, k, v) { console.log('set', k, v); o[k] = v; return true; },
});
p.a;    // get a
p.b = 2;// set b 2（defineProperty 拦截不到新增属性）`,
    related: ['interview-vue3-reactive', 'interview-map-set', 'interview-prototype-new'],
  },
  {
    id: 'interview-iterator-generator',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Iterator / for...of / Generator',
    keywords: ['迭代器', 'Iterator', 'for...of', 'Generator', 'yield', '可迭代协议', 'Symbol.iterator'],
    summary: '可迭代协议（Symbol.iterator）让对象可被 for...of/展开；Generator 用 yield 生成迭代器，可控制流程。',
    content: `**可迭代协议**：对象实现 \`[Symbol.iterator]()\` 方法，返回一个含 \`next()\` 的迭代器（\`{value, done}\`），即可被 \`for...of\`、展开运算符、解构消费。数组、字符串、Map、Set、arguments 都是可迭代对象。

**让普通对象可迭代**：
\`\`\`js
const obj = { a: 1, b: 2 };
obj[Symbol.iterator] = function* () {
  for (const k of Object.keys(this)) yield [k, this[k]];
};
[...obj]; // [['a',1],['b',2]]
\`\`\`

**Generator（生成器）**：\`function*\` 声明，用 \`yield\` 暂停并产出值；调用返回迭代器，\`next()\` 继续执行。
- 可实现协程、异步流程控制（async/await 的前身）、惰性序列。
- \`yield*\` 可委托给另一个可迭代对象。
- \`next(arg)\` 的参数会作为上一个 yield 表达式的值传回生成器内部，实现双向通信。`,
    examples: `function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
for (const n of range(1, 3)) console.log(n); // 1 2 3

function* gen() {
  const x = yield 1;        // 外部 next 传入的值赋给 x
  yield x + 1;
}
const g = gen();
g.next();    // {value:1, done:false}
g.next(10);  // {value:11, done:false}`,
    related: ['interview-async-await', 'interview-destructuring-rest'],
  },
  {
    id: 'interview-modules',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'ES Module 与 CommonJS 的区别',
    keywords: ['ESM', 'CommonJS', 'require', 'import', '循环依赖', 'tree shaking', '动态导入'],
    summary: 'ESM 静态编译、值引用、支持 tree shaking；CJS 运行时加载、值拷贝；循环依赖表现不同。',
    content: `**核心区别**：
- **加载时机**：ESM 是**静态**的，编译时解析依赖（可 tree-shaking、支持 top-level await）；CJS 是**运行时**动态加载。
- **导出方式**：ESM 导出的是**实时绑定（引用）**，导出值变化外部能看到；CJS 的 \`module.exports\` 导出的是**值拷贝**（对象除外，导出对象引用）。
- **this**：ESM 顶层 \`this\` 为 undefined；CJS 中 \`this === module.exports\`。
- **严格模式**：ESM 默认严格模式。
- **互操作**：Node 中 ESM 可 \`import\` CJS（拿到 module.exports），CJS 不能 \`require\` ESM（需动态 import）。

**循环依赖**：
- CJS：require 时返回当前已导出的部分（可能是不完整对象），容易拿到 undefined。
- ESM：基于实时绑定，函数声明会提升，常能正常工作；但顶层变量在未初始化时访问会因 TDZ 报错。

**动态导入 \`import()\`**：返回 Promise，可用于按需加载、代码分割、条件加载。`,
    examples: `// ESM：导出引用
export let count = 0;
export function inc() { count++; }

// 别处 import { count, inc } from ...
inc();
console.log(count); // 1（实时绑定看到变化）`,
    related: ['interview-top-await', 'interview-tree-shaking'],
  },

  // ============ 浏览器 / 渲染 / 事件 / 缓存 ============
  {
    id: 'interview-render-path',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '浏览器渲染流程与回流重绘',
    keywords: ['渲染流程', '关键渲染路径', '回流', '重绘', 'reflow', 'repaint', '合成', 'composite'],
    summary: '解析→DOM/CSSOM→Render Tree→布局→绘制→合成；回流必将重绘，合成最快；避免频繁读写样式。',
    content: `**关键渲染路径（CRP）****：
1. 解析 HTML 构建 DOM，解析 CSS 构建 CSSOM。
2. DOM + CSSOM 合并为 Render Tree（只含可见节点）。
3. **布局（Layout / Reflow 回流）**：计算节点几何位置尺寸。
4. **绘制（Paint 重绘）**：填充像素（颜色、文字、阴影、图片）。
5. **合成（Composite）**：把各层合成到屏幕（GPU 加速，transform/opacity 触发）。

**回流 vs 重绘 vs 合成**：
- 回流：改变几何属性（width/height/padding/margin/position/字体大小）→ 必触发重绘。
- 重绘：改变外观不影响布局（color/background/visibility）→ 不回流。
- 合成：只触发 transform/opacity → 不回流不重绘，走合成线程，最流畅（动画优先用这俩）。

**减少回流**：批量改样式（切换 class 而非逐个改）、脱离文档流（absolute/fixed）、用 \`transform\` 做动画、读写分离避免强制同步布局（layout thrashing）、虚拟列表。`,
    examples: `// 避免强制同步布局：不要在循环里交替读写 offsetWidth
let total = 0;
for (const el of list) {
  total += el.offsetWidth; // 读：可能触发同步布局
}
// 更好：先读缓存，再统一写`,
    related: ['interview-raf', 'interview-core-web-vitals'],
  },
  {
    id: 'interview-event-mechanism',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '事件机制：捕获、冒泡与委托',
    keywords: ['事件捕获', '事件冒泡', '事件委托', 'addEventListener', 'passive', '事件流'],
    summary: '事件流三阶段：捕获→目标→冒泡；事件委托利用冒泡减少监听器；passive 提升滚动性能。',
    content: `**事件流三阶段**（W3C）：
1. 捕获阶段：window → document → ... → 目标元素的父级。
2. 目标阶段：到达事件源。
3. 冒泡阶段：目标 → ... → document → window。

\`addEventListener(type, fn, useCapture)\`：第三个参数为 \`true\` 在捕获阶段触发，默认 \`false\`（冒泡）。

**阻止行为**：
- \`event.stopPropagation()\`：阻止冒泡/捕获传播。
- \`event.stopImmediatePropagation()\`：阻止传播并阻止同元素后续监听器。
- \`event.preventDefault()\`：阻止默认行为（如跳转、表单提交）。

**事件委托**：把子元素事件统一挂到父元素，通过 \`e.target\` 判断。优点：减少监听器数量、动态新增元素无需重新绑定、内存更省。适合列表项点击等。

**passive**：\`addEventListener('scroll', fn, { passive: true })\` 声明监听器不会 preventDefault，浏览器可先滚动再执行回调，避免卡顿（touchmove/wheel 默认真实环境中部分为 passive）。`,
    examples: `document.querySelector('ul').addEventListener('click', e => {
  const li = e.target.closest('li');
  if (li) console.log('clicked', li.dataset.id);
});`,
    related: ['interview-debounce-throttle', 'interview-render-path'],
  },
  {
    id: 'interview-cross-origin',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '跨域与 CORS / JSONP / postMessage',
    keywords: ['跨域', 'CORS', '同源策略', 'JSONP', 'postMessage', '预检', 'preflight', 'withCredentials'],
    summary: '同源策略限制跨源读写；CORS 是标准方案（简单/预检请求），JSONP 仅 GET，postMessage 跨窗口通信。',
    content: `**同源**：协议 + 域名 + 端口 三者相同。不同源即跨域，浏览器限制跨源脚本读写 DOM/Cookie、发 XHR/fetch。

**CORS（跨域资源共享，标准方案）**：
- 服务端返回响应头 \`Access-Control-Allow-Origin\`（\`*\` 或具体源）。
- **简单请求**：GET/HEAD/POST 且 Content-Type 为 \`text/plain/application/x-www-form-urlencoded/multipart/form-data\`、无自定义头 → 直接发。
- **预检请求（preflight）**：非简单请求先发 OPTIONS，带 \`Access-Control-Request-Method/Headers\`，服务端回应允许的方法/头后才发真实请求。
- 带 Cookie：需 \`withCredentials: true\`（前端）+ 服务端 \`Access-Control-Allow-Credentials: true\`，且 Origin 不能为 \`*\`。

**JSONP**：利用 \`<script src>\` 不受同源限制，只支持 GET，依赖服务端配合；现代已少用。
**postMessage**：跨窗口/跨域 iframe 通信，配合 \`message\` 事件 + 校验 origin。
**代理**：开发用 dev server 代理（Vite/webpack proxy），生产用 Nginx 反向代理或后端转发。`,
    examples: `// 跨窗口通信
iframe.contentWindow.postMessage({ a: 1 }, 'https://other.com');
window.addEventListener('message', e => {
  if (e.origin !== 'https://other.com') return;
  console.log(e.data);
});`,
    related: ['http-cors', 'interview-cache'],
  },
  {
    id: 'interview-cache',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '浏览器缓存：强缓存与协商缓存',
    keywords: ['强缓存', '协商缓存', 'Cache-Control', 'ETag', 'Last-Modified', 'Expires', '缓存策略'],
    summary: '强缓存命中不发请求（Cache-Control/Expires）；未命中走协商缓存（ETag/Last-Modified），304 复用本地。',
    content: `**强缓存**（不发请求，直接用本地）：
- \`Cache-Control: max-age=31536000\`（HTTP/1.1，优先级高，相对时间）；可组合 \`public/private/no-cache/no-store\`。
- \`Expires\`（HTTP/1.0，绝对时间，受客户端时钟影响）。
- \`no-cache\` 不是不缓存，而是每次都要协商；\`no-store\` 才是完全不缓存。

**协商缓存**（强缓存失效后，发请求验证资源是否变更）：
- \`Last-Modified / If-Modified-Since\`：基于修改时间，精度秒级，可能误判。
- \`ETag / If-None-Match\`：基于内容哈希，更精确（优先级高于 Last-Modified）。
- 未变：返回 **304 Not Modified**，浏览器用本地缓存；变了：返回 200 + 新资源。

**策略建议**：
- 带 hash 的静态资源（JS/CSS/图片）：\`Cache-Control: max-age=一年, immutable\`。
- HTML 入口：\`no-cache\`，保证及时更新。
- 频繁变动的接口：\`no-store\` 或短 max-age + ETag。`,
    examples: `// Nginx 对带 hash 资源设置强缓存
location ~* \.(js|css|png)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}`,
    related: ['http-cache', 'interview-cross-origin', 'interview-core-web-vitals'],
  },
  {
    id: 'interview-storage',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Cookie / Storage / IndexedDB 对比',
    keywords: ['Cookie', 'localStorage', 'sessionStorage', 'IndexedDB', '缓存', '存储', '容量'],
    summary: 'Cookie 小且随请求发送；Storage 同步简单；IndexedDB 大容量异步，支持索引与事务。',
    content: `| 特性 | Cookie | localStorage | sessionStorage | IndexedDB |
|------|--------|--------------|----------------|-----------|
| 容量 | ~4KB | ~5MB | ~5MB | 数百MB+ |
| 生命周期 | 可设过期 | 手动清除 | 关闭标签即清 | 手动清除 |
| 与请求 | 每次自动携带 | 否 | 否 | 否 |
| 访问 | 同源 | 同源 | 同源+同标签 | 同源 |
| 操作 | 同步字符串 | 同步字符串 | 同步字符串 | 异步、结构化、支持索引/事务 |

**选用建议**：
- Cookie：身份凭证（设 \`HttpOnly + Secure + SameSite\` 防 XSS/CSRF）。
- localStorage：长期、少量、非敏感数据（主题、偏好）。
- sessionStorage：单次会话临时数据。
- IndexedDB：大容量结构化数据、离线应用、复杂查询（如 PWA 离线缓存）。

**注意**：localStorage 同步且有容量上限，存大对象会阻塞主线程；Web SQL 已废弃。`,
    examples: `localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');

// Cookie 设置（注意 secure/samesite）
document.cookie = 'token=abc; Secure; SameSite=Lax';`,
    related: ['interview-cache', 'sec-xss', 'auth-jwt'],
  },
  {
    id: 'interview-gc',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'V8 垃圾回收与内存泄漏排查',
    keywords: ['垃圾回收', 'GC', 'V8', '标记清除', '分代回收', '内存泄漏', 'heap snapshot'],
    summary: 'V8 分代回收：新生代 Scavenge、老生代标记清除/整理；内存泄漏常见于未清理引用。',
    content: `**可达性算法**：从 GC Roots（全局对象、执行栈等）出发，不可达的对象被回收。

**V8 分代式回收**：
- **新生代**（存活短）：Scavenge 算法，From/To 半空间复制，存活对象晋升老生代（经历过一次 GC 或 To 空间占用超 25%）。
- **老生代**（存活长）：标记-清除（Mark-Sweep）+ 标记-整理（Mark-Compact，解决碎片），配合增量标记/惰性清理减少停顿。
- **新生代**用对象晋升；**全停顿（Stop-The-World）**会阻塞主线程，现代 V8 用并发/并行标记降低影响。

**常见内存泄漏**：
1. 意外的全局变量（未声明变量）。
2. 未清理的定时器 / 事件监听器。
3. 闭包持有大对象。
4. 脱离 DOM 的引用（删除节点但变量仍指向）。
5. 控制台日志引用（开发期）。

**排查**：Chrome DevTools → Memory → Heap snapshot 对比、Allocation instrumentation on timeline；Performance 监控。`,
    examples: `// 泄漏示例：组件销毁未清理
const timer = setInterval(() => {}, 1000);
// 忘记 clearInterval(timer)

// 正确：生命周期结束清理
onUnmounted(() => clearInterval(timer));`,
    related: ['interview-scope-closure', 'interview-render-path'],
  },

  // ============ 性能优化 ============
  {
    id: 'interview-raf',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'requestAnimationFrame 与渲染帧率',
    keywords: ['requestAnimationFrame', 'rAF', '帧率', 'FPS', '动画', 'setTimeout'],
    summary: 'rAF 与显示器刷新率同步（通常 60fps），回调在重绘前执行；比 setTimeout 做动画更流畅省电。',
    content: `**requestAnimationFrame(cb)**：浏览器在下次重绘前执行回调，频率与显示器刷新率一致（通常 60Hz ≈ 16.67ms/帧），页面不可见时自动暂停（省电）。

**与 setTimeout 的区别**：
- setTimeout 时间不精确，可能与刷新不同步导致丢帧（肉眼卡顿），且后台标签仍执行。
- rAF 由浏览器统一调度，合并到同一帧，避免 layout thrashing，更流畅。

**每帧预算**：60fps 下每帧 ~16ms，需完成脚本执行 + 样式计算 + 布局 + 绘制 + 合成，超过则掉帧。

**应用**：JS 动画、滚动监听节流、逐帧计算、与 CSS 动画配合。取消用 \`cancelAnimationFrame(id)\`。

**与微任务/渲染的关系**：一帧顺序大致：宏任务 → 微任务 → requestAnimationFrame 回调 → 样式计算/布局/绘制 → （rIC 空闲回调）。`,
    examples: `function animate() {
  el.style.transform = \`translateX(\${x}px)\`;
  x += 2;
  if (x < 300) requestAnimationFrame(animate);
}
requestAnimationFrame(animate);`,
    related: ['interview-render-path', 'interview-debounce-throttle'],
  },
  {
    id: 'interview-core-web-vitals',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Core Web Vitals 性能指标',
    keywords: ['Core Web Vitals', 'LCP', 'INP', 'CLS', 'FID', '性能指标', 'Web Vitals'],
    summary: 'LCP 加载、INP 交互、CLS 稳定性；2024 年 INP 取代 FID；用 web-vitals 库实测并优化。',
    content: `**Core Web Vitals**（Google 核心体验指标，影响搜索排名）：

1. **LCP（Largest Contentful Paint）最大内容绘制**：视口内最大内容元素渲染完成时间。优秀 < 2.5s。
   - 优化：优化首屏大图（压缩/responsive/优先级 preload）、缩短 TTFB（CDN/缓存）、减少阻塞渲染的 JS/CSS、用 font-display 减少字体阻塞。

2. **INP（Interaction to Next Paint）交互到下一绘制**（2024-03 取代 FID）：记录所有交互，取接近最差值（p75）。优秀 < 200ms。
   - 优化：拆分长任务（>50ms）、用 \`scheduler.yield\` / setTimeout 让出主线程、减少事件处理耗时、避免强制同步布局。

3. **CLS（Cumulative Layout Shift）累积布局偏移**：可视元素位置意外移动的总量。优秀 < 0.1。
   - 优化：给图片/视频/广告位设置宽高（aspect-ratio）、字体用 font-display:optional 或预留、避免在内容上方动态插入元素。

**测量**：\`web-vitals\` 库上报真实用户数据（RUM），或 Chrome Lighthouse 实验室数据。`,
    examples: `import { onLCP, onINP, onCLS } from 'web-vitals';
onLCP(console.log);
onINP(console.log);
onCLS(console.log);`,
    related: ['interview-render-path', 'interview-lazy-preload'],
  },
  {
    id: 'interview-lazy-preload',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '懒加载与预加载策略',
    keywords: ['懒加载', 'lazy', '预加载', 'preload', 'prefetch', 'modulepreload', 'IntersectionObserver'],
    summary: '懒加载延迟非关键资源（图片/组件/路由）；preload/prefetch/modulepreload 提前获取关键资源。',
    content: `**懒加载（Lazy Loading）**：
- 图片：\`<img loading="lazy">\`（原生）、\`loading="lazy"\` 也支持 iframe。
- 组件/路由：动态 import 实现代码分割（Vite/webpack 自动分包）。
- 原理：用 \`IntersectionObserver\` 监听元素进入视口再加载（比 scroll 事件 + getBoundingClientRect 性能好，不阻塞主线程）。

**预加载**：
- \`<link rel="preload" as="..." href>\`：**当前页面**关键资源高优先级提前下载（字体、首屏图、关键 JS），不立即执行，用到时直接命中。
- \`<link rel="prefetch" href>\`：**下一页面**可能用到的资源，浏览器空闲时低优先级下载。
- \`<link rel="modulepreload" href>\`：预加载 ES 模块及其依赖（Vite 默认对入口依赖注入）。
- \`<link rel="dns-prefetch">\` / \`preconnect\`：提前 DNS 解析 / 建立连接（含 TLS）。

**优先级**：preload（高，当下用）> 正常请求 > prefetch（低，未来用）。避免 preload 与实际请求重复造成浪费。`,
    examples: `// 组件懒加载（Vue 路由）
const About = () => import('../views/About.vue');

// 图片原生懒加载 + IntersectionObserver
const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.src = e.target.dataset.src;
      io.unobserve(e.target);
    }
  }
});
document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));`,
    related: ['interview-core-web-vitals', 'interview-raf'],
  },
  {
    id: 'interview-worker',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Web Worker / SharedArrayBuffer / Atomics',
    keywords: ['Web Worker', 'SharedArrayBuffer', 'Atomics', '多线程', '主线程', 'postMessage'],
    summary: 'Worker 把计算移出主线程避免卡顿；SharedArrayBuffer + Atomics 实现多线程共享内存与同步。',
    content: `**Web Worker**：在独立线程运行 JS，与主线程通过 \`postMessage\` / \`onmessage\` 通信（结构化克隆，函数不可传）。无法访问 DOM。
- 适用：大量计算（图片处理、加解密、大数据排序）、长任务拆分，避免阻塞主线程导致掉帧。
- 类型：Dedicated Worker（专用）、Shared Worker（多标签共享）、Service Worker（网络代理/离线）。
- 注意：消息传递有序列化开销，大数据可用 \`Transferable Objects\`（Transfer）转移所有权避免拷贝。

**SharedArrayBuffer**：多个 Worker/主线程共享同一块内存（无需拷贝），但需满足跨源隔离（\`Cross-Origin-Opener-Policy: same-origin\` + \`Cross-Origin-Embedder-Policy: require-corp\`）。

**Atomics**：对 SharedArrayBuffer 的原子操作（读写、加减、CAS \`compareExchange\`），防止多线程竞争；\`Atomics.wait/notify\` 可实现线程等待唤醒。`,
    examples: `// 主线程
const worker = new Worker('./calc.js');
worker.postMessage({ n: 1e7 });
worker.onmessage = e => console.log('result', e.data);

// calc.js
self.onmessage = e => {
  let sum = 0;
  for (let i = 0; i < e.data.n; i++) sum += i;
  self.postMessage(sum);
};`,
    related: ['interview-raf', 'interview-core-web-vitals'],
  },
  {
    id: 'interview-css-container-queries',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'CSS 容器查询 @container',
    keywords: ['容器查询', 'container queries', '@container', 'container-type', '响应式', '组件化'],
    summary: '基于容器（而非视口）尺寸应用样式，让组件真正可复用、自适应父容器大小。',
    content: `**容器查询（Container Queries）**：CSS 响应式从“视口驱动”升级为“容器驱动”，组件根据其**父容器**的尺寸变化调整样式，而不是整个视口。

**用法**：
1. 给容器声明 containment：\`container-type: inline-size\`（或 \`size\`、\`normal\`），可命名 \`container-name: card\`。
2. 用 \`@container\` 查询：\`@container (min-width: 400px) { ... }\`。

**与媒体查询区别**：
- \`@media\` 响应整个视口，同一组件在不同位置布局相同。
- \`@container\` 响应组件所在容器，同一组件在侧栏和主区可呈现不同布局，实现“一次编写处处自适应”。

**配套**：\`cqw/cqh/cqi/cqb\` 容器查询单位（相对容器尺寸，类似 vw 但相对容器）。浏览器支持已较完善（Chrome 105+/Safari 16+/Firefox 110+）。`,
    examples: `.card-list { container-type: inline-size; }
.card { display: grid; grid-template-columns: 1fr; }
@container (min-width: 480px) {
  .card { grid-template-columns: 120px 1fr; }
}`,
    related: ['interview-css-has', 'interview-css-modern'],
  },
  {
    id: 'interview-css-has',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'CSS :has() 父选择器',
    keywords: [':has', '父选择器', 'has', '关系选择器', 'CSS 选择器'],
    summary: ':has() 是首个“父选择器”，可根据后代/兄弟元素状态选中父元素，大幅减少 JS 判断。',
    content: `\`:has()\`（关系伪类，Chrome 105+/Safari 15.4+/Firefox 121+）：匹配“包含满足条件后代”的元素，被称为**父选择器**，打破了以往 CSS 只能向下选择的限制。

**常见用法**：
- 选中含某子元素的父级：\`section:has(img) { border: 1px solid; }\`（section 内有图片时加边框）。
- 表单校验联动：\`input:has(:checked) { ... }\` 或 \`.form:has(input:invalid) button { opacity: .5 }\`（含非法输入时禁用提交按钮）。
- 主题切换：\`body:has(.dark) { ... }\`。
- 结合兄弟选择器：\`h1:has(+ h2) { margin-bottom: 0 }\`（h1 后紧跟 h2 时去掉下边距）。

**性能与注意**：浏览器已优化；可在 DevTools 中调试；不支持的浏览器需做降级（可用 \`@supports selector(:has(*))\` 特性检测）。它减少了大量需要 JS 监听状态再切 class 的场景。`,
    examples: `/* 含必填项未填时高亮表单 */
.form:has(input[required]:placeholder-shown) {
  outline: 2px solid orange;
}
/* 只对支持 :has 的浏览器生效 */
@supports selector(:has(*)) {
  .card:has(img) { display: flex; }
}`,
    related: ['interview-css-container-queries', 'interview-css-modern'],
  },
  {
    id: 'interview-css-layer',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'CSS 层叠层 @layer',
    keywords: ['@layer', '层叠层', 'cascade layers', '优先级', 'CSS 优先级'],
    summary: '@layer 让开发者显式控制样式层叠顺序，低层永远无法覆盖高层，解决第三方样式覆盖难题。',
    content: `**层叠层（Cascade Layers，Chrome 99+）**：用 \`@layer\` 把样式分组，层的**声明顺序决定优先级**，后面声明的层优先级更高；低层内再高的选择器特异性（specificity）也无法覆盖高层。

**解决的痛点**：以往覆盖第三方样式（如组件库）只能靠更高特异性或 \`!important\`，难以维护。

**用法**：
\`\`\`css
@layer reset, base, components, utilities; /* 声明顺序即优先级（低→高） */
@layer reset { * { box-sizing: border-box; } }
@layer components { .btn { color: blue; } }
@layer utilities { .text-red { color: red; } } /* 最高，覆盖 components */
\`\`\`
- 未分层的样式优先级**高于**所有已声明层（匿名层）。
- \`@layer\` 内可嵌套 \`@media\` 等。
- \`!important\` 会反转层优先级（重要声明低层反而更高），应谨慎。

**应用**：构建设计系统、管理组件库与业务样式的覆盖关系。`,
    examples: `@layer theme, app;
@layer app {
  .btn { background: #409eff; }
}
@layer theme {
  .btn { background: #333; } /* 即使先写，theme 层更低 */
}
/* app 层在后，最终 .btn 背景 #409eff */`,
    related: ['interview-css-has', 'interview-css-modern'],
  },
  {
    id: 'interview-view-transitions',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'View Transitions API',
    keywords: ['View Transitions', '视图过渡', '页面过渡', 'document.startViewTransition', 'SPA', 'MPA'],
    summary: '原生 API 实现 DOM 更新前后的平滑过渡动画，SPA 与 MPA 均支持，替代手写动画库。',
    content: `**View Transitions API**：浏览器原生提供的“快照过渡”能力，在 DOM 状态切换时（路由切换、列表更新、主题切换）自动生成前后快照并做交叉淡化/动画，无需手写 FLIP 动画。

**SPA 用法**：
\`\`\`js
function updateView() {
  document.startViewTransition(() => {
    // 更新 DOM（切换路由/替换内容）
    updateDOM();
  });
}
\`\`\`
- 过渡期间生成 ::view-transition-old / ::view-transition-new 伪元素，可用 CSS 控制动画。
- 用 \`view-transition-name\` 给元素命名，可实现不同元素间的“共享元素”动画（如卡片点击展开到大图）。

**MPA（跨文档）View Transitions**：通过 \`<meta name="view-transition" content="same-origin">\` + \`@view-transition\` 规则，实现多页应用跨页面过渡（Chrome 已支持）。

**价值**：低成本实现高级动效，提升感知性能与体验；与框架路由结合（Vue Router 7 / React 已有适配）。`,
    examples: `document.startViewTransition(() => {
  app.innerHTML = newHTML;
});

/* CSS：自定义过渡 */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.3s;
}
.hero { view-transition-name: hero; }`,
    related: ['interview-raf', 'interview-css-modern'],
  },
  {
    id: 'interview-scroll-driven',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '滚动驱动动画 Scroll-Driven Animations',
    keywords: ['scroll-driven', '滚动驱动动画', 'animation-timeline', 'scroll()', 'view()', '@scroll-timeline'],
    summary: '纯 CSS 将动画进度绑定到滚动进度，无需 JS 监听 scroll，实现滚动渐显/进度条/视差。',
    content: `**Scroll-Driven Animations**（Chrome 115+，Safari/Firefox 跟进中）：用纯 CSS 把 CSS 动画的时间轴绑定到**滚动进度**，无需 JS 监听 scroll + rAF，性能更好。

**核心**：
- \`animation-timeline: scroll()\`：以容器滚动进度作为动画时间线，\`scroll(block nearest)\` 可指定轴向与滚动容器。
- \`animation-timeline: view()\`：以元素自身在视口中的可见进度为时间线（入场动画、滚动渐显），可用 \`view-timeline-inset\` 调整触发范围。
- \`animation-range: entry 0% cover 50%\`：限定动画在滚动的哪个区间运行。

**示例**：滚动进度条（顶部细线随滚动从 0→100%）、阅读进度、列表项滚入视口淡入上浮、视差背景。

**降级**：不支持的浏览器动画不运行，可用 \`@supports (animation-timeline: scroll())\` 包裹，并提供 JS 兜底；与 \`animation-timeline: auto\` 默认动画不冲突。`,
    examples: `/* 顶部滚动进度条 */
.progress {
  position: fixed; top: 0; left: 0; height: 3px; width: 0;
  background: #409eff; transform-origin: left;
  animation: grow linear;
  animation-timeline: scroll(block root);
}
@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* 元素进入视口淡入 */
.card { animation: reveal linear both; animation-timeline: view(); animation-range: entry 0% cover 30%; }
@keyframes reveal { from { opacity: 0; transform: translateY(30px); } }`,
    related: ['interview-raf', 'interview-view-transitions'],
  },
  {
    id: 'interview-css-modern',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '现代 CSS：aspect-ratio / clamp / 逻辑属性 / subgrid',
    keywords: ['aspect-ratio', 'clamp', 'min', 'max', '逻辑属性', 'subgrid', 'CSS 新特性', '响应式'],
    summary: 'aspect-ratio 固定宽高比、clamp 流式排版、逻辑属性适配 RTL、subgrid 对齐嵌套网格。',
    content: `一组高频实用的现代 CSS 特性：

**aspect-ratio**：直接设置元素宽高比，无需 padding hack：\`aspect-ratio: 16 / 9\`，解决图片/视频占位防 CLS。

**clamp(min, val, max) / min() / max()**：
- \`clamp(1rem, 2vw, 2rem)\`：字号在最小最大间随视口平滑变化（流式排版，减少媒体查询）。
- \`min()/max()\` 在多个值中取小/大。

**逻辑属性（Logical Properties）**：用 block/inline 替代 top/left 等物理属性，自动适配 RTL/书写模式：
- 盒模型：\`margin-inline / padding-block / border-inline-start\`。
- 尺寸：\`inline-size / block-size\`（替代 width/height）。
- 定位：\`inset-inline-start\`（替代 left/right）。

**subgrid**：\`grid-template-columns: subgrid\`，让嵌套网格继承父网格轨道，实现跨层级对齐（如卡片内元素与外层网格线对齐）。

**gap**：Flex 也支持 \`gap\`（row-gap/column-gap），比 margin 更可控。`,
    examples: `.box { aspect-ratio: 16 / 9; }
.title { font-size: clamp(1rem, 1rem + 1vw, 2rem); }
.card {
  margin-inline: auto;     /* 水平居中，适配 RTL */
  padding-block: 1rem;     /* 上下内边距 */
  inline-size: min(90%, 720px);
}`,
    related: ['interview-css-container-queries', 'interview-core-web-vitals'],
  },
  {
    id: 'interview-vite',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Vite 原理：按需编译与依赖预构建',
    keywords: ['Vite', 'esbuild', 'Rollup', '依赖预构建', '按需编译', 'HMR', 'ESM'],
    summary: '开发态用浏览器原生 ESM 按需编译（esbuild 超快），预构建依赖；生产用 Rollup 打包；HMR 精准。',
    content: `**Vite 核心思想**：利用浏览器原生 ES Module，开发时不打包，按需编译；生产用 Rollup 打包。

**开发态**：
1. **依赖预构建（dep optimization）**：启动时用 esbuild 把 CJS/多文件依赖（如 lodash）打成单文件 ESM，减少请求数与浏览器处理开销；结果缓存到 \`node_modules/.vite\`。
2. **源码按需编译**：浏览器请求哪个模块才编译哪个（Vue/TS/JSX 由 esbuild/对应插件转译），未修改的模块返回 304，冷启动极快。
3. **HMR**：以模块为边界，只替换变更模块及其依赖边界，状态保留；速度与项目规模解耦。

**生产构建**：基于 Rollup，支持代码分割、Tree Shaking、CSS 代码分割、资源哈希、动态导入。

**为什么快**：esbuild 用 Go 编写，转译速度比 JS 工具快 10~100 倍；按需加载避免全量打包。

**插件机制**：兼容 Rollup 插件（钩子大部分通用）+ Vite 独有钩子（configureServer、transformIndexHtml 等）。`,
    examples: `// vite.config.js 示例
export default defineConfig({
  plugins: [vue()],
  optimizeDeps: { include: ['lodash-es'] }, // 强制预构建
  build: {
    rollupOptions: {
      output: { manualChunks: { vue: ['vue', 'vue-router'] } },
    },
  },
  server: { proxy: { '/api': 'http://localhost:3000' } },
});`,
    related: ['interview-tree-shaking', 'interview-modules'],
  },
  {
    id: 'interview-tree-shaking',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Tree Shaking 原理与副作用',
    keywords: ['Tree Shaking', '摇树优化', 'sideEffects', 'ESM', '死代码消除', 'DCE'],
    summary: '基于 ESM 静态结构消除未使用的导出代码；package.json 的 sideEffects 标记无副作用文件可更激进删除。',
    content: `**Tree Shaking（摇树优化）**：打包时移除“被 import 但从未使用”的代码（dead code elimination），依赖 ES Module 的**静态结构**（import/export 在编译期可确定，不能动态变化）。CommonJS 因 require 运行时动态，难以可靠 tree-shaking。

**前提条件**：
1. 使用 ESM（import/export）。
2. 打包器（Rollup/webpack/Vite）支持。
3. 压缩阶段（如 Terser/esbuild）会真正删除未引用代码。

**副作用（sideEffects）**：模块顶层执行可能产生副作用（如改全局变量、注入 CSS、polyfill）。打包器不敢删“有副作用”的模块。
- 在 \`package.json\` 声明 \`"sideEffects": false\` 表示所有模块无副作用，可放心删除未引用部分。
- 或数组形式保留有副作用的文件：\`"sideEffects": ["*.css", "./src/polyfill.js"]\`。

**注意**：
- 导入整个对象再取属性（\`import _ from 'lodash'; _.map\`）无法 tree-shaking；应具名导入（\`import { map } from 'lodash-es'\`）。
- CSS 的 tree-shaking 可用 PurgeCSS / UnoCSS 按需生成。`,
    examples: `// 无法 tree-shake：整体导入
import _ from 'lodash';
_.chunk(arr, 2);

// 可以 tree-shake：具名导入
import { chunk } from 'lodash-es';
chunk(arr, 2);

// package.json
{ "sideEffects": ["*.css"] }`,
    related: ['interview-vite', 'interview-modules'],
  },
  {
    id: 'interview-security',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '前端安全：XSS / CSRF / CSP / 点击劫持',
    keywords: ['XSS', 'CSRF', 'CSP', '点击劫持', '安全', '转义', 'SameSite', 'HttpOnly'],
    summary: 'XSS 注入脚本靠转义+CSP 防御；CSRF 靠 SameSite/Token/校验 Referer；点击劫持用 X-Frame-Options 防御。',
    content: `**XSS（跨站脚本攻击）**：攻击者注入恶意脚本到页面执行。
- 类型：存储型（存数据库）、反射型（URL 参数）、DOM 型（前端 JS 处理）。
- 防御：① 对输出做 HTML 转义（Vue/React 默认转义，v-html/dangerouslySetInnerHTML 需谨慎）；② CSP 内容安全策略限制脚本来源；③ Cookie 设 HttpOnly 防窃取；④ 输入过滤/消毒（DOMPurify）。

**CSRF（跨站请求伪造）**：诱导已登录用户在恶意站点发起对目标站点的请求（借 Cookie）。
- 防御：① Cookie 设 \`SameSite=Lax/Strict\`；② 后端校验 Token（CSRF Token）或自定义头；③ 校验 Referer/Origin；④ 关键操作二次确认。

**CSP（Content Security Policy）**：通过响应头 \`Content-Security-Policy\` 限制资源加载来源，例如 \`default-src 'self'\`、禁止内联脚本，是 XSS 的纵深防御。

**点击劫持（Clickjacking）**：用透明 iframe 覆盖目标页面，诱导用户点击。
- 防御：响应头 \`X-Frame-Options: DENY/SAMEORIGIN\`，或 CSP \`frame-ancestors 'none'\`。

**其它**：敏感操作防重放（幂等/nonce）、前端不存机密、错误信息脱敏、依赖安全审计（npm audit）。`,
    examples: `// 渲染前转义（简易）
function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

// Nginx 安全头
add_header X-Frame-Options "SAMEORIGIN";
add_header Content-Security-Policy "default-src 'self'; script-src 'self'";
add_header X-XSS-Protection "1; mode=block";`,
    related: ['sec-xss', 'auth-jwt', 'interview-storage'],
  },
  {
    id: 'interview-http2-3',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'HTTP/2 与 HTTP/3',
    keywords: ['HTTP/2', 'HTTP/3', '多路复用', '头部压缩', 'HPACK', 'QPACK', 'QUIC', '队头阻塞'],
    summary: 'HTTP/2 二进制分帧多路复用、头部压缩、服务器推送；HTTP/3 基于 QUIC 解决传输层队头阻塞。',
    content: `**HTTP/2**（2015）：
1. **二进制分帧**：报文拆成二进制帧，解析更快。
2. **多路复用**：一个 TCP 连接并发多个流（stream），请求响应互不阻塞，解决 HTTP/1.1 的队头阻塞（需连接数/域名分片）。
3. **头部压缩 HPACK**：静态表 + 动态表 + 霍夫曼编码，减少重复头开销。
4. **服务器推送**：服务端主动推送资源（实际应用有限，已逐步废弃）。
5. **流优先级**：可设置依赖与权重。

**HTTP/2 的局限**：仍基于 TCP，TCP 层丢包会阻塞该连接上所有流（传输层队头阻塞）。

**HTTP/3**（2022 标准化）：
- 基于 **QUIC**（UDP 之上的可靠传输协议）而非 TCP+TLS。
- 彻底解决队头阻塞：各流独立，丢包只影响对应流。
- 内置 TLS 1.3，握手更快（0-RTT）。
- **连接迁移**：基于连接 ID 而非四元组，网络切换（Wi-Fi→4G）不断连。
- 头部压缩用 **QPACK**。

**现状**：主流浏览器与 CDN 已支持 HTTP/3，服务端需配置（Nginx 1.25+、Cloudflare 等）。`,
    examples: `// Nginx 启用 HTTP/2 与 HTTP/3
listen 443 ssl;
http2 on;
listen 443 quic reuseport;          # HTTP/3
add_header Alt-Svc 'h3=":443"; ma=86400';`,
    related: ['http-http2', 'interview-https', 'interview-cache'],
  },
  {
    id: 'interview-https',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'HTTPS 与 TLS 握手过程',
    keywords: ['HTTPS', 'TLS', '握手', '证书', '对称加密', '非对称加密', 'CA', 'TLS 1.3'],
    summary: 'HTTPS = HTTP + TLS；握手用非对称加密协商对称密钥，后续通信对称加密；TLS 1.3 简化为 1-RTT。',
    content: `**为什么需要 HTTPS**：防窃听（加密）、防篡改（完整性）、防冒充（身份认证）。

**加密方式**：
- **对称加密**：加解密同一密钥，速度快，但密钥分发难。
- **非对称加密**：公钥加密、私钥解密（或私钥签名、公钥验签），安全但慢。
- HTTPS 结合：握手阶段用非对称加密协商出会话密钥，之后用对称加密传输数据。

**TLS 1.2 握手（简化）**：
1. ClientHello：客户端支持的 TLS 版本、加密套件、随机数 client_random。
2. ServerHello + 证书 + ServerHelloDone：服务端选套件，下发证书（含公钥），随机数 server_random。
3. 客户端校验证书（CA 链、有效期、域名、吊销），生成 pre-master，用服务端公钥加密发送（ClientKeyExchange）。
4. 双方用 client_random + server_random + pre_master 计算出会话密钥，发 Finished 验证。
5. 后续用对称密钥加密通信。

**TLS 1.3**：简化为 1-RTT（支持 0-RTT），移除不安全算法（RSA 密钥交换、静态 DH），默认前向保密，握手更快更安全。

**证书**：由 CA 签发，证明域名身份；链：根证书 → 中间证书 → 站点证书。`,
    examples: `// Node 简单 HTTPS 服务
import https from 'node:https';
import fs from 'node:fs';
https.createServer({
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
}, (req, res) => res.end('hello')).listen(443);`,
    related: ['sec-https', 'interview-http2-3', 'interview-security'],
  },
  {
    id: 'interview-vue3-reactive',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Vue3 响应式原理（Proxy + effect）',
    keywords: ['Vue3', '响应式', 'reactive', 'ref', 'effect', 'Proxy', '依赖收集', '触发更新'],
    summary: '用 Proxy 代理对象，get 收集依赖（track），set 触发更新（trigger）；effect 建立响应关联。',
    content: `**核心机制**：Vue3 用 \`Proxy\`（替代 Vue2 的 \`Object.defineProperty\`）对数据做代理，结合**发布订阅**实现响应式。

**三大角色**：
1. **effect（副作用函数）**：包裹渲染/计算逻辑，执行时访问响应式数据从而建立依赖。
2. **track（依赖收集）**：在 Proxy 的 get 拦截器中，把当前 effect 记录到该属性的依赖集合里（WeakMap: target → Map: key → Set: effects）。
3. **trigger（触发更新）**：在 set 拦截器中，属性变化时取出对应 effect 集合重新执行。

**ref vs reactive**：
- \`reactive\`：代理对象（基于 Proxy），只对对象生效，解构会丢失响应式（需 toRefs）。
- \`ref\`：用 \`.value\` 包裹，支持原始类型；内部对对象仍走 reactive，对原始值用 getter/setter。

**计算/侦听**：computed 是带缓存的 effect（dirty 标记）；watch/watchEffect 基于 effect 调度。

**为何比 Vue2 好**：可拦截新增/删除属性、数组索引/length、Map/Set；懒代理（访问到才代理嵌套对象）；性能更好。`,
    examples: `// 极简响应式原理
const targetMap = new WeakMap();
let activeEffect;
function track(target, key) {
  if (!activeEffect) return;
  let m = targetMap.get(target);
  if (!m) targetMap.set(target, (m = new Map()));
  let s = m.get(key);
  if (!s) m.set(key, (s = new Set()));
  s.add(activeEffect);
}
function trigger(target, key) {
  targetMap.get(target)?.get(key)?.forEach(fn => fn());
}
function reactive(obj) {
  return new Proxy(obj, {
    get(t, k) { track(t, k); return t[k]; },
    set(t, k, v) { t[k] = v; trigger(t, k); return true; },
  });
}`,
    related: ['interview-proxy', 'interview-vdom-diff', 'vue-reactive'],
  },
  {
    id: 'interview-vdom-diff',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '虚拟 DOM 与 Diff 算法',
    keywords: ['虚拟DOM', 'vdom', 'diff', 'patch', 'key', '双端比较', '最长递增子序列', 'Vue3'],
    summary: '虚拟 DOM 用 JS 对象描述节点，diff 后最小化更新真实 DOM；key 是 diff 优化的关键。',
    content: `**虚拟 DOM（Virtual DOM）**：用 JS 对象描述真实 DOM 结构（tag/props/children），数据变化时生成新 VNode，与旧 VNode 对比（diff），把差异 patch 到真实 DOM。

**为什么用 vdom**：
1. 跨平台（抽象层可渲染到 DOM/小程序/WebGL/Native）。
2. 减少直接 DOM 操作次数，批量更新。
3. 声明式编程，开发者无需手动操作 DOM。
（注意：vdom 不一定比直接操作 DOM 快，它的价值是可维护性与跨平台；性能靠 diff 优化与批量更新。）

**Diff 优化前提（同层比较）**：只比较同层节点，不跨层，时间复杂度从 O(n³) 降到 O(n)。

**Vue3 的 diff（快速 Diff）**：
1. 先比较**头对头、尾对尾**的相同节点（前缀/后缀相同直接复用）。
2. 处理仅新增/仅删除的情况。
3. 中间未知段：构建新节点 key→index 映射，对旧节点在新序列中的位置求**最长递增子序列（LIS）**，保持不动的节点最少移动，其余移动/挂载/卸载。

**key 的作用**：给 vnode 稳定标识，diff 时判断节点是否可复用；用 index 作 key 在列表逆序/插入时会导致错误复用与性能下降，应使用唯一稳定 id。`,
    examples: `// 用唯一 id 作 key，不要用 index
<ul>
  <li v-for="item in list" :key="item.id">{{ item.name }}</li>
</ul>

// 反例：:key="index" 在中间插入项时会导致后续节点全部重新渲染`,
    related: ['interview-vue3-reactive', 'vue-reactive', 'interview-render-path'],
  },
  {
    id: 'interview-web-components',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Web Components：Custom Elements / Shadow DOM',
    keywords: ['Web Components', 'Custom Elements', 'Shadow DOM', 'template', 'slot', '自定义元素', '封装'],
    summary: '浏览器原生组件化：自定义元素 + 影子 DOM 实现样式与行为封装，框架无关、可复用。',
    content: `**Web Components** 是一套浏览器原生组件化标准，由三部分组成：

1. **Custom Elements（自定义元素）**：用 \`customElements.define()\` 注册标签名（必须含连字符，如 \`<my-card>\`），继承 \`HTMLElement\`，通过生命周期回调（\`connectedCallback / disconnectedCallback / attributeChangedCallback\`）管理。
2. **Shadow DOM（影子 DOM）**：\`attachShadow({ mode: 'open' | 'closed' })\` 把组件内部 DOM 与外部隔离，样式互不污染（外部样式无法穿透，内部 scoped）。
3. **HTML Template**：\`<template>\` 与 \`<slot>\` 提供惰性模板与内容分发（类似 Vue/React 的插槽）。

**特性**：框架无关（可在 Vue/React/原生中使用）、真正的样式隔离、浏览器原生支持（无需运行时）。
**局限**：无数据驱动（需自己处理属性→渲染）、SEO 与表单参与需要额外处理（\`ElementInternals\`）、生态不如框架丰富。常用于设计系统、微前端子应用、跨框架组件库（如一些 UI 库的底层）。

**属性反射**：用 \`observedAttributes\` + \`attributeChangedCallback\` 让属性变化驱动更新。`,
    examples: `class MyCard extends HTMLElement {
  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = \`
      <style>:host { display: block; border: 1px solid #ddd; padding: 8px; }</style>
      <slot></slot>
    \`;
  }
}
customElements.define('my-card', MyCard);
// <my-card>hello</my-card>`,
    related: ['interview-proxy', 'interview-vue3-reactive'],
  },
  {
    id: 'interview-wasm-webgpu',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'WebAssembly 与 WebGPU',
    keywords: ['WebAssembly', 'WASM', 'WebGPU', '性能', 'GPU', 'wasm', '计算密集', '图形'],
    summary: 'WASM 让 C/C++/Rust 等近原生速度在浏览器运行；WebGPU 提供现代底层 GPU 访问，取代 WebGL。',
    content: `**WebAssembly（WASM）**：一种二进制指令格式，可把 C/C++/Rust/Go 等编译成接近原生速度的模块在浏览器（和 Node）中运行。
- 优势：性能高、可移植、安全（沙箱）、与 JS 互操作。
- 适用：计算密集型（视频/图片编解码、加密、科学计算、游戏引擎、仿真）、把大型 C++ 库搬到 Web（如 Figma、AutoCAD、ffmpeg.wasm）。
- 加载：\`WebAssembly.instantiate(bytes)\` 得到模块实例，调用其导出函数；通过线性内存与 JS 共享数据。
- 注意：WASM 不能直接访问 DOM，需通过 JS 桥接；有启动加载与编译成本，适合热点路径。

**WebGPU**：下一代 Web 图形与计算 API（W3C 标准化中，Chrome/Safari 已支持），取代老旧的 WebGL。
- 提供更底层、更现代的 GPU 抽象（管线、绑定组、命令缓冲），与 Vulkan/Metal/D3D12 对齐。
- 支持**通用计算（GPGPU）**，不仅是图形——可在 GPU 上跑大规模并行计算（AI 推理、物理模拟）。
- 性能更好、更安全，多线程友好（Web Worker 中可用）；API 较底层，通常用库（three.js、wgpu）封装。

**趋势**：AI 网页端推理（如 transformers.js / WebLLM）大量依赖 WASM + WebGPU。`,
    examples: `// 加载并调用 WASM 导出函数
const { instance } = await WebAssembly.instantiateStreaming(fetch('add.wasm'));
console.log(instance.exports.add(2, 3)); // 5

// WebGPU 检测
if (!navigator.gpu) console.log('WebGPU 不支持');
const adapter = await navigator.gpu.requestAdapter();
const device = await adapter.requestDevice();`,
    related: ['interview-worker', 'interview-modules'],
  },
  // ============ 面试高频（续：新技术与重点） ============
  {
    id: 'interview-symbol',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Symbol 与内置符号（well-known symbols）',
    keywords: ['Symbol', '内置符号', 'iterator', 'hasInstance', 'toPrimitive', '元编程'],
    summary: 'Symbol 提供唯一值避免属性冲突；内置符号（Symbol.iterator 等）用于自定义对象默认行为，是元编程基础。',
    content: `**Symbol**：ES6 新增的原始类型，\`Symbol()\` 每次返回唯一值永不相等，常作对象属性键避免命名冲突。
- \`Symbol.for(key)\` 全局注册表，同 key 复用；\`Symbol.keyFor\` 反查。
- 不被 \`for...in\`、\`Object.keys\`、\`JSON.stringify\` 枚举；用 \`Object.getOwnPropertySymbols\` 获取。
- 不能用 \`new\` 调用。

**内置符号（well-known symbols）**是语言内部行为的钩子：
- \`Symbol.iterator\`：使对象可被 \`for...of\` 迭代。
- \`Symbol.asyncIterator\`：异步迭代。
- \`Symbol.hasInstance\`：自定义 \`instanceof\`。
- \`Symbol.toPrimitive\`：对象转原始值。
- \`Symbol.species\`：派生类构造函数。
- \`Symbol.replace/match/search/split\`：字符串方法钩子。

**用途**：定义不冲突的键、实现迭代协议、框架内部标记位。`,
    examples: `const s1 = Symbol('id'), s2 = Symbol('id');
console.log(s1 === s2); // false
const obj = { [s1]: 1, name: 'a' };
console.log(Object.keys(obj)); // ['name']
console.log(Object.getOwnPropertySymbols(obj)); // [Symbol(id)]

const range = { from: 1, to: 3, [Symbol.iterator]() {
  let i = this.from;
  return { next: () => ({ value: i, done: i++ > this.to }) };
}};
console.log([...range]); // [1,2,3]`,
    related: ['interview-iterator-generator', 'interview-proxy'],
  },
  {
    id: 'interview-bigint',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'BigInt 大整数',
    keywords: ['BigInt', '大整数', '精度', 'MAX_SAFE_INTEGER', 'n 后缀'],
    summary: 'BigInt 表示任意精度整数，解决 Number 超 2^53 精度丢失；与 Number 不能隐式混合运算。',
    content: `**背景**：Number 是双精度浮点，安全整数范围 \`-(2^53-1) ~ 2^53-1\`，超出会精度丢失（如 \`9007199254740993\` 变 \`9007199254740992\`）。

**BigInt**：
- 字面量加 \`n\`：\`123n\`；或 \`BigInt('9007199254740993')\`。
- 支持 + - * /（向零取整）** % 比较。
- 不能与 Number 混合运算（\`1n + 1\` 抛 TypeError），可比较（\`1n < 2\`）。
- 不支持一元 \`+\`；\`typeof 1n === 'bigint'\`。
- \`JSON.stringify(1n)\` 抛错，需自定义 toJSON 转字符串。

**场景**：订单号、雪花 ID、加密、高精度计算。前端展示大整数常用字符串传输避免丢精度。`,
    examples: `const big = 9007199254740993n;
console.log(big.toString()); // '9007199254740993'
console.log(10n / 3n);       // 3n（向零取整）
console.log(2n ** 64n);      // 18446744073709551616n
try { 1n + 1 } catch (e) { console.log(e.name); } // TypeError`,
    related: ['interview-type-check', 'interview-implicit-conversion'],
  },
  {
    id: 'interview-regex-modern',
    category: 'javascript',
    subcategory: 'js-interview',
    title: '现代正则：命名捕获组、后行断言、d / v 标志',
    keywords: ['正则', '命名捕获组', '后行断言', 'd标志', 'v标志', 'hasIndices'],
    summary: '命名捕获组提升可读性；后行断言向左匹配；d 标志返回索引，v 标志支持字符集集合运算。',
    content: `**命名捕获组（ES2018）**：\`(?<name>...)\` 命名，结果用 \`match.groups.name\`；替换用 \`$<name>\`，反向引用 \`\\k<name>\`。

**后行断言（ES2018）**：正向后行 \`(?<=y)x\`、负向后行 \`(?<!y)x\`；先行断言 \`x(?=y)\`/\`x(?!y)\` 早已支持。

**d 标志（hasIndices, ES2022）**：让 match/exec 返回每个捕获组的**起止索引** \`indices\`，便于定位高亮。

**v 标志（ES2024）**：字符集升级，支持集合运算（交集 \`&&\`、差集 \`--\`、并集）与多字符转义，如 \`/[\\w--[0-9]]/v\` 匹配字母不含数字。

**其它**：\`s\`（dotAll，\`.\` 匹配换行）、\`u\`（Unicode 处理 emoji 码点）、\`\\p{...}\` 属性转义（\`\\p{Emoji}\`）。

**性能**：避免回溯爆炸（嵌套量词），大文本用 \`matchAll\` 或流式。`,
    examples: `const re = /(?<year>\\d{4})-(?<month>\\d{2})/;
const m = '2026-12'.match(re);
console.log(m.groups.year, m.groups.month); // 2026 12
console.log('2026-12'.replace(re, '$<month>/$<year>')); // 12/2026

console.log('price $12'.match(/(?<=\\$)\\d+/)[0]); // 12
const md = 'abc123'.match(/(\\d+)/d);
console.log(md.indices[1]); // [3,6]`,
    related: ['interview-string-new-methods'],
  },
  {
    id: 'interview-error-cause',
    category: 'javascript',
    subcategory: 'js-interview',
    title: 'Error cause 与 AggregateError',
    keywords: ['Error', 'cause', 'AggregateError', '错误链', 'any', '错误处理'],
    summary: 'Error 支持 cause 串联错误链保留原始错误；AggregateError 聚合多个错误（Promise.any 全失败时使用）。',
    content: `**Error cause（ES2022）**：构造时传第二参数 \`{ cause: err }\`，\`error.cause\` 保留原始错误，便于追溯错误链不丢上下文。Node 控制台递归打印 cause 链。

**AggregateError（ES2021）**：把多个错误聚合成一个，含 \`errors\` 数组。最常见于 \`Promise.any\`——全部失败时 reject 一个 AggregateError。

**错误类型**：Error 及子类 TypeError/RangeError/ReferenceError/SyntaxError/URIError；可自定义 \`class BizError extends Error\`。

**最佳实践**：捕获后不吞错，用 cause 链保留栈；async 未捕获 rejection 触发 \`unhandledrejection\`。`,
    examples: `try {
  try { JSON.parse('not json'); }
  catch (e) { throw new Error('解析配置失败', { cause: e }); }
} catch (e) {
  console.log(e.message); // 解析配置失败
  console.log(e.cause);   // SyntaxError
}
Promise.any([Promise.reject('a'), Promise.reject('b')])
  .catch(e => console.log(e.errors)); // ['a','b']`,
    related: ['interview-promise', 'interview-global-error'],
  },
];
