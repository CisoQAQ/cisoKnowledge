import Category from '../../models/Category';
import KnowledgeItem from '../../models/KnowledgeItem';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const topCategories = await Category.find({ parentId: null }).sort({ sort: 1 });

    const result = [];
    for (const top of topCategories) {
      const subcategories = await Category.find({ parentId: top.id }).sort({ sort: 1 });

      const topObj = {
        id: top.id,
        name: top.name,
        icon: top.icon,
        description: top.description,
        children: subcategories.map(sub => ({
          id: sub.id,
          name: sub.name,
          icon: sub.icon,
          description: sub.description,
          children: [],
        })),
      };

      result.push(topObj);
    }

    return {
      code: 200,
      data: result,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error.message || '获取完整分类树失败',
    });
  }
});
