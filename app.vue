<template>
  <div class="app-container">
    <header v-if="isLoggedIn" class="app-header">
      <div class="brand" @click="navigateTo('/')">CISO Knowledge</div>
      <nav class="nav-buttons">
        <el-button text @click="navigateTo('/')">首页</el-button>
        <el-button text @click="navigateTo('/ai')">AI 问答</el-button>
        <el-button type="primary" plain @click="handleLogout">退出</el-button>
      </nav>
    </header>

    <main class="app-main" :class="{ 'no-header': !isLoggedIn }">
      <NuxtPage />
    </main>
  </div>
</template>

<script setup>
  const isLoggedIn = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    const cookie = useCookie('isLoggedIn');
    cookie.value = null;
    isLoggedIn.value = false;
    router.push('/login');
  };
</script>

<style scoped>
  .app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }
  .app-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    background-color: #fff;
    border-bottom: 1px solid #eee;
  }
  .brand {
    font-size: 18px;
    font-weight: 700;
    color: #667eea;
    letter-spacing: 2px;
    cursor: pointer;
  }
  .nav-buttons {
    display: flex;
    gap: 12px;
  }
  .app-main {
    flex: 1;
    width: 100%;
  }
  .app-main.no-header {
    align-items: center;
    justify-content: center;
  }
</style>
