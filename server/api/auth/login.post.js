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

    const user = await User.findOne({ username });
    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized',
        message: '用户名或密码错误',
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized',
        message: '用户名或密码错误',
      });
    }

    return {
      code: 200,
      message: '登录成功',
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
      message: error.message || '登录失败',
    });
  }
});
