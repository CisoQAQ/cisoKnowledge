import KnowledgeItem from '../../models/KnowledgeItem';
import Category from '../../models/Category';

export default defineEventHandler(async event => {
  try {
    await connectToDatabase();

    const query = getQuery(event);
    const q = query.q?.toString().trim();

    if (!q) {
      return { code: 200, data: [], total: 0 };
    }

    const keyword = q.toLowerCase();

    const items = await KnowledgeItem.find({
      $or: [
        { title: { $regex: keyword, $options: 'i' } },
        { content: { $regex: keyword, $options: 'i' } },
        { summary: { $regex: keyword, $options: 'i' } },
        { keywords: { $in: [new RegExp(keyword, 'i')] } },
      ],
    }).select('-_id -__v -createdAt -updatedAt');

    const subcategories = await Category.find({ level: 2 }).lean();
    const subMap = {};
    subcategories.forEach(s => {
      subMap[s.id] = s.name;
    });

    const results = items
      .map(item => {
        let score = 0;
        const title = item.title.toLowerCase();
        if (title === keyword) score += 100;
        else if (title.includes(keyword)) score += 50;
        if (item.keywords?.some(k => k.toLowerCase() === keyword)) score += 40;
        else if (item.keywords?.some(k => k.toLowerCase().includes(keyword))) score += 20;
        if (item.summary?.toLowerCase().includes(keyword)) score += 10;
        if (item.content?.toLowerCase().includes(keyword)) score += 5;

        return {
          ...item.toObject(),
          categoryName: subMap[item.category] || item.category,
          score,
        };
      })
      .filter(r => r.score > 0)
      .sort((a, b) => b.score - a.score);

    return {
      code: 200,
      data: results,
      total: results.length,
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: error.message || '搜索失败',
    });
  }
});
