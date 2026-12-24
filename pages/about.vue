<template>
  <div class="about-page">
    <el-card shadow="hover">
      <template #header>
        <span>关于项目</span>
      </template>
      <p>这是一个基于 <b>Vue 3 + Vite + Nuxt 3 + Element Plus</b> 的项目框架。</p>
      <el-button @click="goHome">返回首页</el-button>
    </el-card>
  </div>
</template>

<script setup>
const router = useRouter();

const goHome = () => {
  router.push('/');
};
</script>

<style scoped>
.about-page {
  padding: 24px;
}
</style>
