import KnowledgeItem from '../../../models/KnowledgeItem';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const { id } = getRouterParams(event);
    const item = await KnowledgeItem.findOne({ id }).select('-_id -__v -createdAt -updatedAt');

    if (!item) {
      throw createError({
        statusCode: 404,
        message: '知识点不存在',
      });
    }

    return {
      code: 200,
      data: item,
    };
  } catch (error) {
    if (error.statusCode) throw error;
    throw createError({
      statusCode: 500,
      message: error.message || '获取知识点详情失败',
    });
  }
});
