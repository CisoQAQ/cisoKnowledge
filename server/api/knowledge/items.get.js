import KnowledgeItem from '../../models/KnowledgeItem';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const query = getQuery(event);
    const { id, category, subcategory } = query;

    let filter = {};
    if (id) filter.id = id;
    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;

    const items = await KnowledgeItem.find(filter).select('-_id -__v -createdAt -updatedAt').sort({ id: 1 });

    return {
      code: 200,
      data: items,
      total: items.length,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error.message || '获取知识点失败',
    });
  }
});
