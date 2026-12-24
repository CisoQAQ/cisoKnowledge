import Category from '../../models/Category';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const query = getQuery(event);
    const topId = query.topId;

    const subcategories = await Category.find({ parentId: topId }).sort({ sort: 1 });

    return {
      code: 200,
      data: subcategories.map(s => ({
        id: s.id,
        name: s.name,
        icon: s.icon,
        description: s.description,
        parentId: s.parentId,
      })),
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error.message || '获取子分类失败',
    });
  }
});
