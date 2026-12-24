// ============================================================
// 知识库统一出口
// - categories : 分类树，见 ./categories.js
// - items      : 全部知识点，按子分类文件汇总导出
// 每个子分类的内容独立存放在 ./<分类id>.js 中，方便持续扩充。
// ============================================================

import { categories } from './categories.js';
import html from './html.js';
import css from './css.js';
import javascript from './javascript.js';
import dom from './dom.js';
import vue from './vue.js';
import engineering from './engineering.js';
import nodejs from './nodejs.js';
import api from './api.js';
import auth from './auth.js';
import mq from './mq.js';
import mysql from './mysql.js';
import redis from './redis.js';
import mongodb from './mongodb.js';
import http from './http.js';
import tcp from './tcp.js';
import security from './security.js';
import git_basics from './git-basics.js';
import git_advanced from './git-advanced.js';
import docker from './docker.js';
import cicd from './cicd.js';
import k8s from './k8s.js';

export { categories };

export const items = [
  ...html,
  ...css,
  ...javascript,
  ...dom,
  ...vue,
  ...engineering,
  ...nodejs,
  ...api,
  ...auth,
  ...mq,
  ...mysql,
  ...redis,
  ...mongodb,
  ...http,
  ...tcp,
  ...security,
  ...git_basics,
  ...git_advanced,
  ...docker,
  ...cicd,
  ...k8s,
];

export function getAllSubcategories() {
  const list = [];
  for (const top of categories) {
    for (const sub of top.children) {
      list.push({ ...sub, parentId: top.id, parentName: top.name });
    }
  }
  return list;
}

export function findSubcategoryById(id) {
  for (const top of categories) {
    const found = top.children.find(c => c.id === id);
    if (found) return { ...found, parentId: top.id, parentName: top.name };
  }
  return null;
}

export function findTopCategoryById(id) {
  return categories.find(c => c.id === id);
}
