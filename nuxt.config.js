// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@element-plus/nuxt'],
  elementPlus: {
    importStyle: 'css',
  },
  devtools: { enabled: true },
  compatibilityDate: '2026-11-11',
  runtimeConfig: {
    ai: {
      openaiApiKey: process.env.OPENAI_API_KEY || '',
      openaiBaseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
      openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      tavilyApiKey: process.env.TAVILY_API_KEY || '',
    },
  },
  app: {
    head: {
      title: 'CISO',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'CISO - Vue3 + Vite + Nuxt + Element Plus' },
      ],
    },
  },
  css: ['element-plus/dist/index.css', 'element-plus/theme-chalk/dark/css-vars.css'],
});
