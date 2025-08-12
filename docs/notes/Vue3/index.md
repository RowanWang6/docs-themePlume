---
title: Vue3
permalink: /Vue3/
createTime: 2024/08/05 10:48:39
---

# 总览

## 目标

> - 掌握 Vue3 的核心特性及其与 TypeScript 的结合优势。
>
> - 能够搭建 Vue3 与 TypeScript 的开发环境，并初始化项目。
>
> - 熟悉 TypeScript 的核心概念及其在 Vue3 中的应用。
>
> - 全面掌握 Vue3 的 Composition API、Script Setup、组件开发、路由和状态管理等核心功能。
>
> - 能够通过实战案例构建一个完整的 Vue3 + TypeScript 项目。
>
> - 学习 Vue3 项目的性能优化技巧和团队协作建议。
>
> - 规划 Vue3 和 TypeScript 的深入学习与进阶方向。

## 目录

[[toc]]

## 大纲

### 第一部分：Vue3 与 TypeScript 项目初始化及开发环境搭建

#### Vue3 介绍及生态简介

- Vue3 的核心特性与相较于 Vue2 的改进

- Vue3 与 TypeScript 的结合优势

- Vue3 的使用场景及行业应用

#### 开发环境搭建

- Node.js 与包管理工具 (npm / pnpm / yarn)

- IDE 推荐与插件配置（VS Code + Vue / TypeScript 插件）

- Git 版本管理基础

#### 基于 Vite 初始化 Vue3 项目

- Vite 的优势与核心概念

- 使用 Vite 初始化 Vue3 项目

  ```bash
  pnpm create vite my-vue-app --template vue-ts
  cd my-vue-app && pnpm install
  ```

- 配置项目文件结构与必要依赖&#x20;

  - 配置 ESLint + Prettier

  - 配置 TypeScript 环境

  - 配置 Vite 别名和路径映射

### 第二部分：深入理解 TypeScript

#### TypeScript 核心概念

- 基本类型与高级类型&#x20;

  - 基本类型：`string`、`number`、`boolean` 等

  - 联合类型与交叉类型

  - 类型别名与接口

  - 泛型与条件类型

- 常用内置工具类型&#x20;

  - `Partial`、`Pick`、`Record`、`Readonly` 等

- 类型断言与类型守卫

#### TypeScript 在 Vue3 中的应用

- Vue3 中 TypeScript 的作用范围

- Props 和 Emits 的类型定义&#x20;

  - 使用 `defineProps` 和 `defineEmits` 定义组件类型

- Composition API 中的类型支持&#x20;

  - `ref` 和 `reactive` 的类型推断

  - `watch` 和 `computed` 的类型约束

- Vue3 + TypeScript 的最佳实践

### 第三部分：全面掌握 Vue3 开发

#### Composition API 和 Script Setup 简介

- 对比 Options API 和 Composition API

- Script Setup 的优势与语法规则

- Script Setup 的使用限制与注意事项

#### 核心功能解析

- 响应式 API&#x20;

  - 使用 `ref` 和 `reactive` 创建响应式数据

  - 响应式数据的解构与失去响应性的问题

- 计算属性和侦听器&#x20;

  - 使用 `computed` 实现高效的计算属性

  - 使用 `watch` 和 `watchEffect` 实现动态侦听

- 生命周期钩子函数&#x20;

  - 常用生命周期钩子：`onMounted`、`onUpdated`、`onUnmounted`

  - 生命周期的 TypeScript 类型推断

#### 组件开发与通信

- Props 和 Emits&#x20;

  - 使用 `defineProps` 和 `defineEmits` 声明式定义组件接口

  - 强类型化 Props 和 Emits 的实现

- 插槽与动态组件&#x20;

  - 具名插槽与默认插槽的最佳实践

  - 动态组件的使用与类型约束

#### Vue Router 与 Pinia 的使用

- Vue Router&#x20;

  - 路由的基本配置与动态路由

  - 路由守卫的实现

- Pinia 状态管理&#x20;

  - Pinia 的安装与核心 API

  - 使用 TypeScript 定义状态、`getters` 和 `actions`

  - Pinia 与 Vue Router 的结合

### 第四部分：构建一个完整的 Vue3 + TypeScript 项目

#### 功能需求

- 展示任务列表

- 新增、删除、编辑任务

- 使用 Pinia 管理全局状态

- 使用 Vue Router 实现单页面路由

#### 实现步骤

1. 创建项目基础架构

2. 定义任务模型与类型接口

3. 使用组件化开发实现各模块

4. 在 Pinia 中管理任务状态

5. 添加路由和页面跳转功能

### 第五部分：优化与总结

#### 性能优化技巧

- Vue3 中的懒加载与动态加载

- Vite 的生产环境优化配置

- 使用 Vue3 的异步组件

#### 代码质量与团队协作

- 使用 ESLint + Prettier 保持代码风格一致性

- 使用 TypeScript 强类型保障代码可维护性

- 提升协作效率的建议：Git 分支管理与代码评审

#### 学习资源与方向建议

- 官方文档与社区资源

- Vue3 相关的实用工具库（VueUse、unocss 等）

- 学习进阶方向（SSR、微前端、Hybrid App）

# 正文

## Vue3 介绍及生态简介

### Vue3 的核心特性与相较于 Vue2 的改进

- **性能提升**：Vue3 引入了新的虚拟 DOM 算法，使得渲染效率更高，特别是在大型应用中表现尤为突出。

- **Composition API**：使得逻辑复用和组织更加灵活，取代了 Vue2 中的 Options API。

- **TypeScript 支持**：Vue3 对 TypeScript 的原生支持更加完善，提供了更好的类型推断和开发体验。

- **更小的体积**：Vue3 的核心库相比 Vue2 更小，同时提高了运行时性能。

- **Fragments 和 Teleport**：允许多个根节点和跨 DOM 节点传送组件内容。

### Vue3 与 TypeScript 的结合优势

- **类型安全**：TypeScript 可以保证组件和属性的类型安全，避免潜在的类型错误。

- **自动推导**：TypeScript 对 Vue3 的 Composition API 提供了自动类型推导，减少了手动声明类型的负担。

- **更好的开发体验**：TypeScript 提供的自动补全和类型检查增强了开发效率和代码可维护性。

### Vue3 的使用场景及行业应用

- **单页应用（SPA）**：利用 Vue3 的路由和状态管理可以很方便地构建 SPA。

- **管理系统**：如企业后台管理系统，可以利用 Vue3 的响应式和组件化特性。

- **电商平台**：Vue3 可以帮助开发快速响应的电商网站，尤其适合需要高交互性的应用。

## 开发环境搭建

### Node.js 与包管理工具 (npm / pnpm / yarn)

- **Node.js**：Vue3 和 Vite 都依赖 Node.js 环境。

- **包管理工具**：&#x20;

  - `npm`：Node.js 默认的包管理工具。

  - `pnpm`：较为快速且节省磁盘空间的包管理工具。

  - `yarn`：由 Facebook 开发，速度较快，适合大型项目。

### IDE 推荐与插件配置（VS Code + Vue / TypeScript 插件）

- **VS Code** 是最受欢迎的编辑器，推荐安装以下插件：&#x20;

  - **Vetur**：提供 Vue.js 的语法高亮、智能提示等功能。

  - **VLS**：对 Vue 文件进行 TypeScript 支持的增强。

  - **ESLint**：检查代码风格与潜在错误。

  - **Prettier**：自动格式化代码。

### Git 版本管理基础

- **Git**：版本控制工具，帮助团队协作开发。&#x20;

  - 常用命令：&#x20;

    - `git init`：初始化 Git 仓库。

    - `git clone <repo>`：克隆远程仓库。

    - `git add .`：将文件添加到暂存区。

    - `git commit -m "message"`：提交更改。

    - `git push`：将本地更改推送到远程仓库。

## 基于 Vite 初始化 Vue3 项目

### Vite 的优势与核心概念

- **更快的启动时间**：Vite 使用原生的 ES 模块加载，极大地提升了启动速度。

- **热模块替换（HMR）**：开发时，Vite 会只替换修改过的模块，而非重新加载整个页面。

- **支持 TypeScript**：Vite 内建支持 TypeScript。

### 使用 Vite 初始化 Vue3 项目

```bash
pnpm create vite my-vue-app --template vue-ts
cd my-vue-app && pnpm install
```

### 配置项目文件结构与必要依赖

- **配置 ESLint + Prettier**

在 `package.json` 中添加 ESLint 和 Prettier 相关的依赖：

```bash
pnpm add -D eslint prettier eslint-plugin-vue eslint-config-prettier eslint-plugin-prettier
```

在 `.eslintrc.js` 中配置：

```javascript
module.exports = {
  extends: [
    'plugin:vue/vue3-recommended',
    'eslint:recommended',
    'prettier',
    'plugin:prettier/recommended',
  ],
  parserOptions: {
    ecmaVersion: 2020,
  },
};
```

- **配置 TypeScript 环境**

确保 `tsconfig.json` 配置正确，Vue3 项目中常见的配置项：

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "node",
    "strict": true,
    "jsx": "preserve",
    "esModuleInterop": true
  },
  "include": ["src/
**/*.ts", "src/**
/
*.d.ts", "src/**/*
.tsx", "src/**/*.vue"]
}
```

- **配置 Vite 别名和路径映射**

在 `vite.config.ts` 中配置：

```typescript
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
```

## TypeScript 核心概念

### 基本类型与高级类型

- **基本类型**：`string`、`number`、`boolean`、`null`、`undefined`。

- **联合类型与交叉类型**：&#x20;

  - 联合类型：`type MyType = string | number;`

  - 交叉类型：`type MyType = { name: string } & { age: number };`

- **类型别名与接口**：&#x20;

  - 类型别名：`type MyType = string | number;`

  - 接口：`interface Person { name: string; age: number; }`

- **泛型与条件类型**：&#x20;

  - 泛型：`function identity<T>(arg: T): T { return arg; }`

  - 条件类型：`type IsString<T> = T extends string ? 'Yes' : 'No';`

### 常用内置工具类型

- **Partial**：将某类型的所有属性变为可选。&#x20;

```typescript
type Person = { name: string; age: number };
type PartialPerson = Partial<Person>; // { name?: string; age?: number }
```

- **Pick**：从类型中选取指定的属性。&#x20;

```typescript
type Person = { name: string; age: number; address: string };
type NameAndAge = Pick<Person, 'name' | 'age'>; // { name: string; age: number }
```

- **Readonly**：将所有属性设置为只读。&#x20;

```typescript
type Person = { name: string; age: number };
type ReadonlyPerson = Readonly<Person>; // { readonly name: string; readonly age: number }
```

### 类型断言与类型守卫

- **类型断言**：`const value = someValue as string;`

- **类型守卫**：使用 `typeof` 或 `instanceof` 来判断类型。

```typescript
function isString(value: any): value is string {
  return typeof value === 'string';
}
```

## TypeScript 在 Vue3 中的应用

### Vue3 中 TypeScript 的作用范围

- Vue3 中，`defineProps` 和 `defineEmits` 可用于定义 props 和 emits 的类型。

- `reactive` 和 `ref` 在 Vue3 中已支持类型推断。

### Props 和 Emits 的类型定义

```typescript
// 定义 props 类型
const props = defineProps<{
  name: string;
  age: number;
}>();
// 定义 emits 类型
const emit = defineEmits<{
  (e: 'update'): void;
}>();
```

### Composition API 中的类型支持

```typescript
const count = ref<number>(0);
const state = reactive<{ name: string }>({ name: 'Vue' });
watch(count, (newValue) => {
  console.log(
count changed to ${newValue}
);
});
```

## Composition API 和 Script Setup 简介

### 对比 Options API 和 Composition API

- **Options API**：通过固定的选项（如 `data`、`methods`、`computed` 等）组织逻辑，适合小型项目。

- **Composition API**：通过函数组合组织逻辑，增强了代码的复用性和可读性，适合大型复杂项目。

**对比表**：

| **特性**     | **Options API**      | **Composition API**    |
| ------------ | -------------------- | ---------------------- |
| 逻辑复用     | 难以复用             | 高度灵活，通过函数复用 |
| 代码组织方式 | 分散式（选项块分离） | 集中式（逻辑分组）     |
| 类型支持     | 限制较多             | 强类型支持             |

#### 示例代码

**Options API 示例**：

```typescript
<script>
export default {
  data() {
    return {
      count: 0,
    };
  },
  methods: {
    increment() {
      this.count++;
    },
  },
};
</script>
<template>
  <div>
    <p>{{ count }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
```

**Composition API 示例**：

```typescript
<script setup lang="ts">
import { ref } from 'vue';
const count = ref(0);
const increment = () => {
  count.value++;
};
</script>
<template>
  <div>
    <p>{{ count }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
```

### Script Setup 的优势与语法规则

- **更简洁**：不需要 `export default`，直接在 `<script setup>` 中编写逻辑。

- **更高效**：消除了组件实例的开销，性能更优。

- **语法规则**：&#x20;

  - 直接使用 `ref` 和 `reactive` 创建状态。

  - 可以使用 `defineProps` 和 `defineEmits` 定义组件接口。

#### 示例代码

```typescript
<script setup lang="ts">
import { ref } from 'vue';
// 定义响应式状态
const message = ref<string>('Hello, Vue3!');
// 定义方法
const updateMessage = () => {
  message.value = 'Hello, TypeScript!';
};
</script>
<template>
  <div>
    <p>{{ message }}</p>
    <button @click="updateMessage">Update Message</button>
  </div>
</template>
```

## 核心功能解析

### 响应式 API

#### 使用 `ref` 和 `reactive` 创建响应式数据

- **`ref`**：用于创建基本数据类型或单一值的响应式数据。

- **`reactive`**：用于创建对象或复杂数据结构的响应式数据。

#### 示例代码

```typescript
<script setup lang="ts">
import { ref, reactive } from 'vue';
// 使用 ref 创建响应式数据
const count = ref(0);
// 使用 reactive 创建响应式对象
const state = reactive({
  name: 'Vue3',
  version: 3,
});
// 定义方法
const increment = () => {
  count.value++;
  state.version++;
};
</script>
<template>
  <div>
    <p>Count: {{ count }}</p>
    <p>{{ state.name }} - Version: {{ state.version }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
```

### 计算属性和侦听器

#### 使用 `computed` 实现高效的计算属性

`computed` 用于根据其他响应式数据派生出新的数据，具备缓存特性。

#### 示例代码

```typescript
<script setup lang="ts">
import { ref, computed } from 'vue';
// 创建响应式数据
const count = ref(0);
// 创建计算属性
const doubleCount = computed(() => count.value * 2);
</script>
<template>
  <div>
    <p>Count: {{ count }}</p>
    <p>Double Count: {{ doubleCount }}</p>
    <button @click="count++">Increment</button>
  </div>
</template>
```

#### 使用 `watch` 和 `watchEffect` 实现动态侦听

- **`watch`**：侦听特定响应式数据的变化。

- **`watchEffect`**：自动收集依赖，执行副作用逻辑。

#### 示例代码

```typescript
<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue';
// 创建响应式数据
const count = ref(0);
// 使用 watch 侦听
watch(count, (newValue, oldValue) => {
  console.log(
Count changed from ${oldValue} to ${newValue}
);
});
// 使用 watchEffect
watchEffect(() => {
  console.log(
Current count is ${count.value}
);
});
</script>
<template>
  <div>
    <p>{{ count }}</p>
    <button @click="count++">Increment</button>
  </div>
</template>
```

### 生命周期钩子函数

Vue3 提供了组合式 API 的生命周期钩子：

| **钩子函数** | **触发时机**   |
| ------------ | -------------- |
| onMounted    | 组件挂载后执行 |
| onUpdated    | 组件更新后执行 |
| onUnmounted  | 组件卸载前执行 |

#### 示例代码

```typescript
<script setup lang="ts">
import { onMounted, onUpdated, onUnmounted, ref } from 'vue';
const count = ref(0);
onMounted(() => {
  console.log('Component mounted');
});
onUpdated(() => {
  console.log('Component updated');
});
onUnmounted(() => {
  console.log('Component unmounted');
});
</script>
<template>
  <div>
    <p>{{ count }}</p>
    <button @click="count++">Increment</button>
  </div>
</template>
```

## 组件开发与通信

### Props 和 Emits

#### 使用 `defineProps` 和 `defineEmits` 声明式定义组件接口

**父子组件通信示例**：

1. **父组件**：

```typescript
<script setup lang="ts">
import ChildComponent from './ChildComponent.vue';
const handleEvent = (message: string) => {
  alert(message);
};
</script>
<template>
  <ChildComponent title="Hello from Parent" @customEvent="handleEvent" />
</template>
```

2. **子组件**：

```typescript
<script setup lang="ts">
const props = defineProps<{ title: string }>();
const emit = defineEmits<{ (e: 'customEvent', message: string): void }>();
const triggerEvent = () => {
  emit('customEvent', 'Hello from Child');
};
</script>
<template>
  <div>
    <p>{{ props.title }}</p>
    <button @click="triggerEvent">Emit Event</button>
  </div>
</template>
```

### 插槽与动态组件

#### 插槽示例

```typescript
<template>
  <div>
    <slot name="header"></slot>
    <slot></slot>
  </div>
</template>
```

**使用插槽**：

```typescript
<template>
  <MyComponent>
    <template #header>
      <h1>Header Content</h1>
    </template>
    <p>Main Content</p>
  </MyComponent>
</template>
```

### 动态组件示例

```typescript
<script setup lang="ts">
import ComponentA from './ComponentA.vue';
import ComponentB from './ComponentB.vue';
import { ref } from 'vue';
const currentComponent = ref('ComponentA');
</script>
<template>
  <component :is="currentComponent" />
  <button @click="currentComponent = 'ComponentB'">Switch Component</button>
</template>
```

## Vue Router 与 Pinia 的使用

### Vue Router

#### 路由的基本配置

Vue Router 是 Vue.js 官方提供的路由管理工具，可以轻松实现单页面应用程序（SPA）的页面导航。

**安装 Vue Router**：

```bash
pnpm add vue-router
```

**配置路由文件**： 在 `src/router/index.ts` 中：

```typescript
import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import About from '@/views/About.vue';
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
```

**在主文件中挂载路由**： 在 `src/main.ts` 中：

```typescript
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
const app = createApp(App);
app.use(router);
app.mount('#app');
```

#### 动态路由和路由守卫

**动态路由**：

```typescript
const routes = [
  {
    path: '/user/:id',
    name: 'User',
    component: () => import('@/views/User.vue'),
  },
];
```

**路由守卫**： 在 `router/index.ts` 中：

```typescript
router.beforeEach((to, from, next) => {
  console.log(
Navigating from ${from.fullPath} to ${to.fullPath}
);
  next();
});
```

**User 组件示例**：

```typescript
<script setup lang="ts">
import { useRoute } from 'vue-router';
const route = useRoute();
const userId = route.params.id;
</script>
<template>
  <div>
    <h1>User ID: {{ userId }}</h1>
  </div>
</template>
```

### Pinia 状态管理

Pinia 是 Vue 官方推荐的状态管理工具，功能强大，且与 TypeScript 兼容性极好。

#### 安装 Pinia

```bash
pnpm add pinia
```

#### 配置 Pinia

在 `src/main.ts` 中：

```typescript
import { createApp } from 'vue';
import App from './App.vue';
import { createPinia } from 'pinia';
const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.mount('#app');
```

#### 创建 Store

在 `src/stores/counter.ts` 中：

```typescript
import { defineStore } from 'pinia';
export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
  }),
  getters: {
    doubleCount: state => state.count * 2,
  },
  actions: {
    increment() {
      this.count++;
    },
  },
});
```

#### 使用 Store

在组件中：

```typescript
<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';
const counterStore = useCounterStore();
const increment = () => {
  counterStore.increment();
};
</script>
<template>
  <div>
    <p>Count: {{ counterStore.count }}</p>
    <p>Double Count: {{ counterStore.doubleCount }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
```

## 构建一个完整的 Vue3 + TypeScript 项目

### 功能需求

- 展示任务列表。

- 新增、删除、编辑任务。

- 使用 Pinia 管理全局状态。

- 使用 Vue Router 实现单页面路由。

### 实现步骤

1. 创建项目基础架构

- 使用 Vite 初始化项目。

- 配置 TypeScript、Vue Router 和 Pinia。

* 定义任务模型与类型接口

在 `src/types/task.ts` 中：

```typescript
export interface Task {
  id: number;
  title: string;
  completed: boolean;
}
```

- 创建任务 Store

在 `src/stores/taskStore.ts` 中：

```typescript
import { defineStore } from 'pinia';
import { Task } from '@/types/task';
export const useTaskStore = defineStore('taskStore', {
  state: () => ({
    tasks: [] as Task[],
  }),
  actions: {
    addTask(task: Task) {
      this.tasks.push(task);
    },
    deleteTask(id: number) {
      this.tasks = this.tasks.filter(task => task.id !== id);
    },
    toggleTaskCompletion(id: number) {
      const task = this.tasks.find(task => task.id === id);
      if (task) {
        task.completed = !task.completed;
      }
    },
  },
});
```

- 创建任务组件

**任务列表组件**： 在 `src/components/TaskList.vue` 中：

```typescript
<script setup lang="ts">
import { useTaskStore } from '@/stores/taskStore';
const taskStore = useTaskStore();
const toggleTask = (id: number) => {
  taskStore.toggleTaskCompletion(id);
};
const deleteTask = (id: number) => {
  taskStore.deleteTask(id);
};
</script>
<template>
  <ul>
    <li v-for="task in taskStore.tasks" :key="task.id">
      <input type="checkbox" v-model="task.completed" @change="toggleTask(task.id)" />
      <span :class="{ completed: task.completed }">{{ task.title }}</span>
      <button @click="deleteTask(task.id)">Delete</button>
    </li>
  </ul>
</template>
<style>
.completed {
  text-decoration: line-through;
}
</style>
```

**新增任务组件**： 在 `src/components/AddTask.vue` 中：

```typescript
<script setup lang="ts">
import { ref } from 'vue';
import { useTaskStore } from '@/stores/taskStore';
const taskTitle = ref('');
const taskStore = useTaskStore();
const addTask = () => {
  if (taskTitle.value.trim()) {
    taskStore.addTask({
      id: Date.now(),
      title: taskTitle.value,
      completed: false,
    });
    taskTitle.value = '';
  }
};
</script>
<template>
  <div>
    <input v-model="taskTitle" placeholder="Enter task title" />
    <button @click="addTask">Add Task</button>
  </div>
</template>
```

- 添加路由和页面跳转功能

在 `src/router/index.ts` 中：

```typescript
import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import TaskPage from '@/views/TaskPage.vue';
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/tasks', name: 'Tasks', component: TaskPage },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
```

**TaskPage.vue**：

```html
<script setup>
  import TaskList from '@/components/TaskList.vue';
  import AddTask from '@/components/AddTask.vue';
</script>
<template>
  <h1>Task Manager</h1>
  <AddTask />
  <TaskList />
</template>
```

## 性能优化技巧

### Vue3 中的懒加载与动态加载

- **懒加载组件**：

```typescript
import { defineAsyncComponent } from 'vue';
const AsyncComponent = defineAsyncComponent(
  () => import('@/components/MyComponent.vue')
);
```

- **路由懒加载**：

```typescript
const routes = [
  { path: '/about', component: () => import('@/views/About.vue') },
];
```

### Vite 的生产环境优化配置

在 `vite.config.ts` 中启用代码分割和优化：

```typescript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue'],
        },
      },
    },
  },
});
```

## 代码质量与团队协作

### 使用 ESLint + Prettier 保持代码风格一致性

1. **安装相关依赖**：

```bash
pnpm add -D eslint prettier eslint-plugin-vue eslint-config-prettier eslint-plugin-prettier
```

2. **配置 `.eslintrc.js`**：

```javascript
module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'plugin:vue/vue3-recommended',
    'eslint:recommended',
    'plugin:prettier/recommended',
  ],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  rules: {
    'vue/multi-word-component-names': 0, // 允许单字组件名称
  },
};
```

3. **配置 `.prettierrc`**：

```json
{
  "semi": true,
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "trailingComma": "es5",
  "arrowParens": "always"
}
```

4. **在项目中格式化代码**：

```bash
pnpm run lint
```

### 使用 TypeScript 强类型保障代码可维护性

1. **配置 `tsconfig.json`**：

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "moduleResolution": "node",
    "strict": true,
    "jsx": "preserve",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["vite/client"]
  },
  "include": ["src/
**/*.ts", "src/**
/
*.d.ts", "src/**/*
.tsx", "src/**/*.vue"]
}
```

2. **在代码中使用接口和类型**：

- **定义接口**：

```typescript
export interface User {
  id: number;
  name: string;
  email: string;
}
```

- **在组件中使用**：

```html
<script setup lang="ts">
  import { ref } from 'vue';
  import { User } from '@/types/user';
  const user = ref<User>({
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
  });
</script>
```

### 提升协作效率的建议：Git 分支管理与代码评审

1. **分支管理策略**：

- **主分支（main/master）**：始终保持可发布的状态。

- **开发分支（develop）**：集成所有开发内容。

- **功能分支（feature/xxx）**：每个功能或模块一个分支。

- **热修复分支（hotfix/xxx）**：用于修复线上问题。

**示例 Git 工作流**：

```typescript
# 创建新功能分支
git checkout -b feature/task-module

# 提交代码
git add .
git commit -m "Add task module"

# 合并到 develop 分支
git checkout develop
git merge feature/task-module

# 推送到远程仓库
git push origin develop
```

2. **代码评审**：

- 使用 GitHub 或 GitLab 的 Pull Request/Merge Request 功能。

- 在评审中关注：&#x20;

  - **代码规范**：是否符合 ESLint 和 Prettier 配置。

  - **逻辑正确性**：是否实现了需求，是否存在潜在问题。

  - **类型安全性**：是否合理使用了 TypeScript 类型。

## 学习资源与方向建议

### 官方文档与社区资源

1. **Vue3 官方文档**：
   <https://vuejs.org/>

2. **TypeScript 官方文档**：
   <https://www.typescriptlang.org/>

3. **Vite 官方文档**：
   <https://vitejs.dev/>

4. **Pinia 官方文档**：
   <https://pinia.vuejs.org/>

5. **VueUse**（Vue3 实用工具库）：
   <https://vueuse.org/>

### Vue3 相关的实用工具库

1. **VueUse**：

- 提供了许多高效的 Composition API 工具，如 `useMouse`、`useLocalStorage`。

- 示例：

```typescript
import { useLocalStorage } from '@vueuse/core';
const user = useLocalStorage('user', { name: 'John Doe' });
```

2. **unocss**：

- 原子化 CSS 工具，适合快速开发样式。

- 示例：

```html
<div class="text-center text-xl font-bold">Hello World</div>
```

3. **Vue Router Utilities**：

- `vue-router` 配合工具库，如 `vue-router-layouts`，可动态加载布局组件。

### 学习进阶方向

1. **服务端渲染（SSR）**：

   - 使用框架：Nuxt.js 3。

   - 学习资源：<https://nuxt.com/>

2. **微前端**：

   - 适合大型企业级项目，分解应用模块化开发。

   - 学习框架：`qiankun`、`single-spa`。

3. **Hybrid App**：

   - Vue3 可配合 Capacitor 或 Cordova 构建跨平台应用。

   - 学习资源：<https://capacitorjs.com/>

4. **性能优化与前端工程化**：

   - 学习 Vite 的生产环境优化。

   - 学习如何使用 Webpack、Rollup 或 Esbuild 进行工程化配置。

5. **GraphQL**：

   - 与 Vue 集成开发，使用 Apollo Client。

   - 学习资源：<https://www.apollographql.com/>

# 相关面试题

## 1. **Vue3 相较于 Vue2 的主要改进有哪些？**

**回答思路：**

1. **性能优化**：&#x20;

   - 虚拟 DOM 的性能改进。

   - 更快的渲染速度和更小的包体积。

2. **Composition API**：&#x20;

   - 更好地复用逻辑和组织代码。

   - 提高大型项目的可维护性。

3. **TypeScript 支持**：&#x20;

   - Vue3 对 TypeScript 的支持更加友好，增强了类型推断和类型检查能力。

4. **新特性**：&#x20;

   - 支持多个根节点（Fragments）。

   - `Teleport` 用于 DOM 节点传送。

   - `Suspense` 用于处理异步组件加载。

**示例回答：**

“Vue3 相较于 Vue2 在性能、代码组织和工具支持方面有了显著提升。通过引入 Composition API，我们能够更高效地复用逻辑，而对 TypeScript 的原生支持则增强了开发体验。此外，Vue3 支持 Fragments、Teleport 和 Suspense，扩展了组件的能力，同时其打包体积更小，更适合现代应用开发。”

## 2. **Composition API 和 Options API 有什么区别？哪种更适合企业级项目？**

**回答思路：**

1. **逻辑复用**：&#x20;

   - Composition API 通过函数更容易复用逻辑。

   - Options API 逻辑分散，复用较困难。

2. **代码组织**：&#x20;

   - Composition API 更灵活，可按功能分组。

   - Options API 固定结构，适合小型项目。

3. **企业级项目适配**：&#x20;

   - Composition API 适合复杂项目，便于逻辑拆分和维护。

   - Options API 更易学习，上手快。

**示例回答：**

“Composition API 和 Options API 各有优劣。Composition API 更灵活，通过 Hooks 模式提高了逻辑复用性，更适合大型项目和复杂逻辑。而 Options API 语法简单直观，更适合小型项目和新手团队。在企业级项目中，我们通常倾向于使用 Composition API。”

## 3. **如何在 Vue3 中使用 TypeScript？它有哪些主要应用场景？**

**回答思路：**

1. **主要应用场景**：&#x20;

   - 定义 Props 和 Emits 的类型。

   - 为组件的响应式数据添加类型约束。

   - 使用接口为复杂数据结构定义类型。

   - 类型推断和代码提示。

2. **关键点**：&#x20;

   - 使用 `defineProps` 和 `defineEmits`。

   - `ref` 和 `reactive` 的类型推断。

   - `watch` 和 `computed` 的类型约束。

**示例回答：**

“Vue3 与 TypeScript 的结合主要体现在对组件的强类型支持上。我们可以通过 `defineProps` 和 `defineEmits` 定义组件接口，使用 `ref` 和 `reactive` 为响应式数据提供类型推断。同时，TypeScript 提供了更好的代码提示和类型检查，提高了代码的安全性和可维护性。”

## 4. **如何解决 Vue3 响应式数据解构后失去响应性的问题？**

**回答思路：**

1. **问题来源**：&#x20;

   - Vue3 的响应式是基于 Proxy 实现的，解构操作会丢失响应式引用。

2. **解决方法**：&#x20;

   - **方法 1**：继续使用原始响应式对象。

   - **方法 2**：使用 `toRefs` 或 `toRef`。

   - **方法 3**：利用 `computed` 生成派生属性。

**示例回答：**

“在 Vue3 中，响应式数据的解构可能会导致响应性丢失。为了解决这个问题，我们可以使用 `toRefs` 保持对象的响应性，或者直接使用 `reactive` 的原始对象。如果只需要一个特定属性的响应性，可以使用 `toRef` 提取。”

## 5. **Vue3 的 Teleport 是什么？有哪些使用场景？**

**回答思路：**

1. **定义**：&#x20;

   - `Teleport` 是 Vue3 的新特性，用于将组件的 DOM 渲染到其他位置（如非组件的父 DOM 节点）。

2. **使用场景**：&#x20;

   - 渲染全局弹窗或模态框。

   - 将特定内容渲染到页面的指定容器中。

3. **代码示例**：

```vue
<template>
  <teleport to="#modal">
    <div class="modal">This is a modal</div>
  </teleport>
</template>
```

**示例回答：**

“`Teleport` 是 Vue3 中用于跨层级渲染的工具。它常用于弹窗、模态框等全局组件的实现，将组件渲染到根节点之外的任意位置，提高了代码的灵活性。”

## 6. **Vue3 的响应式系统是如何实现的？它和 Vue2 有何不同？**

**回答思路：**

1. **Vue3 响应式实现**：&#x20;

   - 基于 ES6 的 Proxy。

   - 可以直接监听对象新增或删除属性。

2. **Vue2 响应式实现**：&#x20;

   - 使用 `Object.defineProperty` 实现，不支持监听新增或删除属性。

3. **优劣对比**：&#x20;

   - Vue3 的响应式系统更高效，性能更好，避免了 Vue2 中的数组性能问题。

**示例回答：**

“Vue3 的响应式系统是基于 Proxy 实现的，而 Vue2 使用的是 `Object.defineProperty`。Proxy 的优势在于可以直接监听对象属性的动态变化，而无需重新定义属性或使用额外 API，如 `Vue.set`，性能和灵活性都得到了显著提升。”

## 7. **如何使用 Pinia 管理全局状态？Pinia 相较于 Vuex 的优势是什么？**

**回答思路：**

1. **Pinia 的优势**：&#x20;

   - 更简单的 API，学习成本低。

   - 内置对 TypeScript 的支持。

   - 模块之间的解耦更加灵活。

2. **使用步骤**：&#x20;

   - 创建 Store。

   - 定义状态（state）、计算属性（getters）、行为（actions）。

   - 在组件中使用。

**示例回答：**

“Pinia 是 Vue3 官方推荐的状态管理工具。它提供了更简洁的 API，并对 TypeScript 的支持更加友好。与 Vuex 不同，Pinia 的 Store 是完全解耦的模块，支持树状组织结构，非常适合复杂项目的状态管理。”

## 8. **Vue3 中如何实现组件间通信？有哪些常见方法？**

**回答思路：**

1. **父子通信**：&#x20;

   - 使用 `props` 和 `emits`。

2. **兄弟通信**：&#x20;

   - 借助状态管理工具（如 Pinia）。

3. **跨层级通信**：&#x20;

   - 使用 `provide` 和 `inject`。

4. **全局通信**：&#x20;

   - 使用事件总线或第三方库（如 Mitt）。

**示例回答：**

“Vue3 中的组件通信可以通过 `props` 和 `emits` 实现父子组件之间的数据交互，使用 `provide` 和 `inject` 实现跨层级通信。而对于兄弟组件或更复杂的场景，可以借助 Pinia 等状态管理工具。”

## 9. **如何优化 Vue3 项目的性能？**

**回答思路：**

1. **懒加载**：&#x20;

   - 路由懒加载。

   - 异步组件加载。

2. **减少不必要的响应式**：&#x20;

   - 使用 `shallowReactive` 或 `shallowRef`。

3. **Vite 构建优化**：&#x20;

   - 开启代码分割。

   - 启用生产环境压缩。

4. **事件监听优化**：&#x20;

   - 使用 `v-once` 防止不必要的更新。

**示例回答：**

“Vue3 项目的性能优化可以从开发阶段和生产阶段入手。开发阶段可以通过懒加载、减少响应式数据提升效率；生产阶段可以通过 Vite 的构建优化减少打包体积。”

## 10. **Vue3 的 Suspense 是什么？如何使用？**

**回答思路：**

1. **定义**：&#x20;

   - `Suspense` 是用于处理异步组件加载的工具，可以在异步内容加载时展示占位内容。

2. **使用方法**：&#x20;

   - 在模板中使用 `<Suspense>` 标签。

   - 配合 `async setup` 实现异步逻辑。

**示例回答：**

```vue
<template>
  <Suspense>
    <template #default>
      <AsyncComponent />
    </template>
    <template #fallback>
      <div>Loading...</div>
    </template>
  </Suspense>
</template>
```

“Suspense 是 Vue3 用于处理异步组件加载的新特性。它允许在异步数据加载完成之前显示一个备用内容，提高了用户体验，特别是在网络延迟较高的情况下。”
