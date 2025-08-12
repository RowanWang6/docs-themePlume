/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from 'vuepress-theme-plume';

export const zhNavbar = defineNavbarConfig([
  { text: '首页', link: '/' },
  {
    text: '笔记',
    items: [
      { text: 'Web3', link: '/notes/Web3/' },
      { text: 'React', link: '/notes/React/' },
      { text: 'JavaScript', link: '/notes/JavaScript/' },
      { text: 'Java', link: '/notes/Java/' },
      { text: 'Node.js', link: '/notes/Nodejs/index.md' },
      { text: 'Vue2', link: '/notes/Vue2/' },
      { text: 'Vue3', link: '/notes/Vue3/' },
      { text: 'CSS3', link: '/notes/CSS3/' },
      { text: 'BOC', link: '/notes/BOC/' },
    ],
  },
  {
    text: '机器学习',
    items: [{ text: 'DeepSort', link: '/ML/DeepSort/' }],
  },
  {
    text: '工具箱',
    items: [{ text: '武汉公积金贷款计算', link: '/tools/fundCalc/' }],
  },
  {
    text: '算法',
    link: '/algorithm/',
  },
]);

export const enNavbar = defineNavbarConfig([
  { text: 'Home', link: '/en/' },
  { text: 'Blog', link: '/en/blog/' },
  { text: 'Tags', link: '/en/blog/tags/' },
  { text: 'Archives', link: '/en/blog/archives/' },
  {
    text: 'Notes',
    items: [
      { text: 'Web3', link: '/en/notes/Web3/' },
      { text: 'React', link: '/en/notes/React/' },
      { text: 'JavaScript', link: '/en/notes/JavaScript/' },
      { text: 'Java', link: '/en/notes/Java/' },
      { text: 'Node.js', link: '/en/notes/Nodejs/index.md' },
      { text: 'Vue2', link: '/en/notes/Vue2/' },
      { text: 'Vue3', link: '/en/notes/Vue3/' },
      { text: 'CSS3', link: '/en/notes/CSS3/' },
      { text: 'BOC', link: '/en/notes/BOC/' },
    ],
  },
  {
    text: 'Machine Learning',
    items: [{ text: 'DeepSort', link: '/en/ML/DeepSort/' }],
  },
  {
    text: 'Toolbox',
    items: [{ text: 'Fund Calculator', link: '/en/tools/fundCalc/' }],
  },
  {
    text: 'Algorithm',
    link: '/en/algorithm/',
  },
]);
