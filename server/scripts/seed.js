// 以后若在 data/knowledge.js 中新增/修改数据，只需重新执行 npm run seed 即可同步到数据库。预览已在
import mongoose from 'mongoose';
import { categories, items } from '../../data/knowledge.js';
import Category from '../models/Category.js';
import KnowledgeItem from '../models/KnowledgeItem.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cisoKnowledge';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Category.deleteMany({});
    await KnowledgeItem.deleteMany({});
    const categoryDocs = [];
    let sortIndex = 0;

    for (const top of categories) {
      categoryDocs.push({
        id: top.id,
        name: top.name,
        icon: top.icon,
        description: top.description,
        parentId: null,
        level: 1,
        sort: sortIndex++,
      });

      for (const sub of top.children || []) {
        categoryDocs.push({
          id: sub.id,
          name: sub.name,
          icon: sub.icon || '',
          description: sub.description || '',
          parentId: top.id,
          level: 2,
          sort: sortIndex++,
        });
      }
    }

    await Category.insertMany(categoryDocs);
    console.log(`[Seed] 分类导入完成: ${categoryDocs.length} 条`);

    console.log('[Seed] 导入知识点数据...');
    const itemDocs = items.map(item => ({
      id: item.id,
      category: item.category,
      subcategory: item.subcategory || '',
      title: item.title,
      keywords: item.keywords || [],
      summary: item.summary || '',
      content: item.content || '',
      examples: item.examples || '',
      related: item.related || [],
    }));

    await KnowledgeItem.insertMany(itemDocs);
    console.log(`[Seed] 知识点导入完成: ${itemDocs.length} 条`);

    console.log('[Seed] ✅ 数据初始化完成！');
  } catch (error) {
    console.error('[Seed] ❌ 初始化失败:', error);
  } finally {
    await mongoose.disconnect();
    console.log('[Seed] 连接已断开');
  }
}

seed();
