import Category from '../../models/Category';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const categories = await Category.find({ parentId: null }).sort({ sort: 1 });

    const result = categories.map(top => ({
      id: top.id,
      name: top.name,
      icon: top.icon,
      description: top.description,
    }));

    return {
      code: 200,
      data: result,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error.message || '获取分类失败',
    });
  }
});
