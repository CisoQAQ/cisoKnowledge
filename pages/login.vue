<template>
  <div class="login-page">
    <main class="login-main">
      <div class="illustration-wrap">
        <img src="~/assets/img/loginChat2.svg" alt="login illustration" class="illustration" />
      </div>

      <div class="form-card">
        <h1 class="form-title">{{ isLogin ? 'Sign In' : 'Create New Account' }}</h1>
        <p class="form-subtitle">CISO Knowledge - {{ isLogin ? 'Sign In' : 'Sign Up' }}</p>

        <el-form ref="formRef" :model="form" :rules="rules" class="login-form" @submit.prevent="handleSubmit">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="Name" size="large" clearable />
          </el-form-item>

          <el-form-item prop="password">
            <el-input v-model="form.password" type="password" placeholder="Password" size="large" show-password />
          </el-form-item>

          <el-button type="primary" size="large" class="submit-btn" :loading="loading" @click="handleSubmit">
            {{ isLogin ? 'Sign In' : 'Create Account' }}
          </el-button>
        </el-form>

        <p class="switch-text">
          {{ isLogin ? "Don't have an account?" : 'Already have an account?' }}
        </p>
        <el-button class="switch-btn" size="large" @click="toggleMode">
          {{ isLogin ? 'Sign Up' : 'Sign In' }}
        </el-button>

        <p class="ad-text">Advertising space for sale :(</p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';

definePageMeta({ layout: false });

const isLogin = ref(true);
const loading = ref(false);
const formRef = ref(null);

const form = reactive({
  username: '',
  password: '',
});

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, message: '用户名至少 3 个字符', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 个字符', trigger: 'blur' },
  ],
};

const toggleMode = () => {
  isLogin.value = !isLogin.value;
  formRef.value?.clearValidate();
};

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
  } catch {
    return;
  }

  loading.value = true;
  try {
    const url = isLogin.value ? '/api/auth/login' : '/api/auth/register';
    const { data, error } = await useFetch(url, {
      method: 'POST',
      body: { ...form },
    });

    if (error.value) {
      const err = error.value.data;
      ElMessage.error(err?.message || (isLogin.value ? '登录失败' : '注册失败'));
      return;
    }

    ElMessage.success(data.value?.message || (isLogin.value ? '登录成功' : '注册成功'));
    if (isLogin.value) {
      const auth = useAuth();
      auth.value = true;
      navigateTo('/');
    } else {
      isLogin.value = true;
    }
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background-color: #f7f8fa;
  display: flex;
  flex-direction: column;
}

.login-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px 60px;
  gap: 40px;
}

.illustration-wrap {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 55%;
}

.illustration {
  width: 100%;
  max-width: 560px;
  height: auto;
  object-fit: contain;
}

.form-card {
  width: 380px;
  background-color: #fff;
  border-radius: 16px;
  padding: 40px 36px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
}

.form-title {
  font-size: 26px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 8px;
  background: linear-gradient(90deg, #7c6ef0, #9b5cf6);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.form-subtitle {
  text-align: center;
  color: #9ca3af;
  font-size: 13px;
  margin: 0 0 28px;
}

.login-form {
  margin-bottom: 20px;
}

.login-form :deep(.el-form-item) {
  margin-bottom: 22px;
}

.login-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  box-shadow: 0 0 0 1px #e5e7eb inset;
}

.submit-btn {
  width: 100%;
  border-radius: 10px;
  height: 44px;
  font-size: 15px;
  font-weight: 600;
  border: none;
  background: linear-gradient(90deg, #8b9cf7, #9b5cf6);
}

.switch-text {
  text-align: center;
  color: #6b7280;
  font-size: 13px;
  margin: 0 0 10px;
}

.switch-btn {
  width: 100%;
  border-radius: 10px;
  height: 44px;
  font-size: 14px;
  font-weight: 600;
  color: #9b5cf6;
  border-color: #9b5cf6;
  background-color: #fff;
}

.switch-btn:hover {
  color: #9b5cf6 !important;
  border-color: #9b5cf6 !important;
}

.ad-text {
  text-align: center;
  color: #c4c9d4;
  font-size: 12px;
  margin: 24px 0 0;
}

@media (max-width: 900px) {
  .login-main {
    flex-direction: column;
    justify-content: center;
  }
  .illustration-wrap {
    max-width: 100%;
    max-height: 300px;
  }
}
</style>
