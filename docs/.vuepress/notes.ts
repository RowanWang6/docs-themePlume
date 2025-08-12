/**
 * @see https://theme-plume.vuejs.press/guide/document/ 查看文档了解配置详情。
 *
 * Notes 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 *
 * 请注意，你应该先在这里配置好 Notes，然后再启动 vuepress，主题会在启动 vuepress 时，
 * 读取这里配置的 Notes，然后在与 Note 相关的 Markdown 文件中，自动生成 permalink。
 *
 * 如果你发现 侧边栏没有显示，那么请检查你的配置是否正确，以及 Markdown 文件中的 permalink
 * 是否是以对应的 note 配置的 link 的前缀开头。 是否展示侧边栏是根据 页面链接 的前缀 与 `note.link`
 * 的前缀是否匹配来决定。
 */

/**
 * 在受支持的 IDE 中会智能提示配置项。
 *
 * - `defineNoteConfig` 是用于定义单个 note 配置的帮助函数
 * - `defineNotesConfig` 是用于定义 notes 集合的帮助函数
 *
 * 通过 `defineNoteConfig` 定义的 note 配置，应该填入 `defineNotesConfig` 的 notes 数组中
 */
import { defineNoteConfig, defineNotesConfig } from 'vuepress-theme-plume';

/* =================== locale: zh-CN ======================= */

const zhDemoNote = defineNoteConfig({
  dir: 'demo',
  // `dir` 所指向的目录中的所有 markdown 文件，其 permalink 需要以 `link` 配置作为前缀
  // 如果 前缀不一致，则无法生成侧边栏。
  // 所以请确保  markdown 文件的 permalink 都以 `link` 开头
  link: '/demo',
  // 手动配置侧边栏结构
  sidebar: ['', 'foo', 'bar'],
  // 根据文件结构自动生成侧边栏
  // sidebar: 'auto',
});

const zhWeb3Note = defineNoteConfig({
  dir: 'Web3',
  // `dir` 所指向的目录中的所有 markdown 文件，其 permalink 需要以 `link` 配置作为前缀
  // 如果 前缀不一致，则无法生成侧边栏。
  // 所以请确保  markdown 文件的 permalink 都以 `link` 开头
  link: '/Web3',
  // 手动配置侧边栏结构
  sidebar: ['index', 'Solidity'],
  // 根据文件结构自动生成侧边栏
  // sidebar: 'auto',
});

const zhVue3Note = defineNoteConfig({
  dir: 'Vue3',
  link: '/Vue3',
  sidebar: [
    // {
    //   text: '目录',
    //   link: '#目录',
    // },
    {
      text: '大纲',
      link: '#大纲',
    },
    {
      text: 'Vue3 介绍及生态简介',
      link: '#vue3-介绍及生态简介-1',
    },
    {
      text: '开发环境搭建',
      link: '#开发环境搭建-1',
    },
    {
      text: '基于 Vite 初始化 Vue3 项目',
      link: '#基于-vite-初始化-vue3-项目-1',
    },
    {
      text: 'TypeScript 核心概念',
      link: '#typescript-核心概念-1',
    },
    {
      text: 'TypeScript 在 Vue3 中的应用',
      link: '#typescript-在-vue3-中的应用-1',
    },
    {
      text: 'Composition API 和 Script Setup 简介',
      link: '#composition-api-和-script-setup-简介-1',
    },
    {
      text: '核心功能解析',
      link: '#核心功能解析-1',
    },
    {
      text: '组件开发与通信',
      link: '#组件开发与通信-1',
    },
    {
      text: 'Vue Router 与 Pinia 的使用',
      link: '#vue-router-与-pinia-的使用-1',
    },
    {
      text: '构建一个完整的 Vue3 + TypeScript 项目',
      link: '#构建一个完整的-vue3-typescript-项目-1',
    },
    {
      text: '性能优化技巧',
      link: '#性能优化技巧-1',
    },
    {
      text: '代码质量与团队协作',
      link: '#代码质量与团队协作-1',
    },
    {
      text: '学习资源与方向建议',
      link: '#学习资源与方向建议-1',
    },
    {
      text: '相关面试题',
      link: '#相关面试题',
    },
  ],
  // sidebar: [
  //   {
  //     text: '总览',
  //     link: '#总览',
  //   },
  //   {
  //     text: 'Vue3 介绍及生态简介',
  //     link: '#vue3-介绍及生态简介',
  //   },
  //   {
  //     text: '开发环境搭建',
  //     link: '#开发环境搭建',
  //   },
  //   {
  //     text: '基于 Vite 初始化 Vue3 项目',
  //     link: '#基于-vite-初始化-vue3-项目',
  //   },
  //   {
  //     text: 'TypeScript 核心概念',
  //     link: '#typescript-核心概念',
  //   },
  //   {
  //     text: 'TypeScript 在 Vue3 中的应用',
  //     link: '#typescript-在-vue3-中的应用',
  //   },
  //   {
  //     text: 'Composition API 和 Script Setup 简介',
  //     link: '#composition-api-和-script-setup-简介',
  //   },
  //   {
  //     text: '核心功能解析',
  //     link: '#核心功能解析',
  //   },
  //   {
  //     text: '组件开发与通信',
  //     link: '#组件开发与通信',
  //   },
  //   {
  //     text: 'Vue Router 与 Pinia 的使用',
  //     link: '#vue-router-与-pinia-的使用',
  //   },
  //   {
  //     text: '构建一个完整的 Vue3 + TypeScript 项目',
  //     link: '#构建一个完整的-vue3-typescript-项目',
  //   },
  //   {
  //     text: '性能优化技巧',
  //     link: '#性能优化技巧',
  //   },
  //   {
  //     text: '代码质量与团队协作',
  //     link: '#代码质量与团队协作',
  //   },
  //   {
  //     text: '学习资源与方向建议',
  //     link: '#学习资源与方向建议',
  //   },
  //   {
  //     text: '相关面试题',
  //     link: '#相关面试题',
  //   },
  // ],
});
const zhNodeJSNote = defineNoteConfig({
  dir: 'Nodejs',
  link: '/Nodejs',
  sidebar: [
    { text: 'Section1', link: '#section-1' },
    { text: 'Section2', link: '#section-2' },
    { text: 'Section3', link: '#section-3' },
    { text: 'Section4', link: '#section-4' },
    { text: 'Section5', link: '#section-5' },
    { text: 'Section6', link: '#section-6' },
  ],
});

/**
 * 导出所有的 note
 * 每一个 note 都应该填入到 `notes.notes` 数组中
 * （zhDemoNote 为参考示例，如果不需要它，请删除）
 */
export const zhNotes = defineNotesConfig({
  dir: 'notes',
  link: '/',
  notes: [zhDemoNote, zhWeb3Note, zhVue3Note, zhNodeJSNote],
});

/* =================== locale: en-US ======================= */

const enDemoNote = defineNoteConfig({
  dir: 'demo',
  // `dir` 所指向的目录中的所有 markdown 文件，其 permalink 需要以 `link` 配置作为前缀
  // 如果 前缀不一致，则无法生成侧边栏。
  // 所以请确保  markdown 文件的 permalink 都以 `link` 开头
  link: '/demo',
  // 手动配置侧边栏结构
  sidebar: ['', 'foo', 'bar'],
  // 根据文件结构自动生成侧边栏
  // sidebar: 'auto',
});

/**
 * 导出所有的 note
 * 每一个 note 都应该填入到 `notes.notes` 数组中
 * （enDemoNote 为参考示例，如果不需要它，请删除）
 */
export const enNotes = defineNotesConfig({
  dir: 'en/notes',
  link: '/en/',
  notes: [enDemoNote],
});
