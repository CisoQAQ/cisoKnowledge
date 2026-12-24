import bcrypt from 'bcryptjs';
import User from '../../models/User';

export default defineEventHandler(async event => {
  try {
    const body = await readBody(event);
    const { username, password } = body || {};

    if (!username || !password) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Bad Request',
        message: '用户名和密码不能为空',
      });
    }

    await connectToDatabase();

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      throw createError({
        statusCode: 409,
        statusMessage: 'Conflict',
        message: '用户名已存在',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      password: hashedPassword,
    });

    return {
      code: 200,
      message: '注册成功',
      data: {
        id: user._id,
        username: user.username,
      },
    };
  } catch (error) {
    if (error.statusCode) {
      throw error;
    }
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: error.message || '注册失败',
    });
  }
});
