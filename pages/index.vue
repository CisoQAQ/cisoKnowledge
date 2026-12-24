<template>
  <div class="home-page">
    <div class="bg-animation">
      <div class="bubble bubble-1"></div>
      <div class="bubble bubble-2"></div>
      <div class="bubble bubble-3"></div>
      <div class="bubble bubble-4"></div>
    </div>

    <div class="hero-section">
      <div class="hero-badge">
        <span class="badge-dot"></span>
        全新版本 · 2026
      </div>
      <h1 class="hero-title">
        <span class="title-gradient">CISO</span>
        <span class="title-outline">Knowledge</span>
      </h1>
      <p class="hero-subtitle">从入门到精通，构建完整的技术知识体系</p>

      <div class="search-box">
        <el-input v-model="searchKeyword" placeholder="搜索技术栈、知识点..." size="large" clearable @keyup.enter="handleSearch">
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" size="large" @click="handleSearch">
          <el-icon><Search /></el-icon>
          搜索
        </el-button>
      </div>

      <div class="ai-entry">
        <el-button class="ai-entry-btn" size="large" @click="goToAi">
          <el-icon><ChatDotRound /></el-icon>
          问问 AI — 联网搜索资料，给出解决方案
        </el-button>
      </div>

      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-number">{{ totalCategories }}</span>
          <span class="stat-label">技术分类</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-number">{{ totalItems }}</span>
          <span class="stat-label">知识点</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-number">{{ practiceCount }}</span>
          <span class="stat-label">可实践</span>
        </div>
      </div>
    </div>

    <div class="content-section">
      <div v-if="hasSearched" class="search-section">
        <div class="search-results-header">
          <div class="results-count">
            共找到
            <span class="count-num">{{ searchResults.length }}</span>
            条与「
            <span class="count-kw">{{ searchKeyword }}</span>
            」相关的结果
          </div>
          <el-button text class="clear-search-btn" @click="clearSearch">
            <el-icon><Close /></el-icon>
            清除搜索
          </el-button>
        </div>

        <div v-if="searchResults.length === 0" class="search-empty">
          <el-empty description="未找到相关知识点，换个关键词试试" />
        </div>

        <div v-else class="search-results">
          <div v-for="result in searchResults" :key="result.id" class="search-result-item" @click="goToItem(result)">
            <div class="result-row">
              <div class="result-main">
                <div class="result-meta">
                  <el-tag size="small" class="result-cat-tag">{{ result.categoryName }}</el-tag>
                  <span class="result-relevance">相关度 {{ result.relevance }}</span>
                </div>
                <h3 class="result-title" v-html="highlightText(result.title)"></h3>
                <p class="result-summary">{{ result.summary }}</p>
                <div class="result-match" v-if="result.matchSnippet">
                  <span class="match-label">内容中包含：</span>
                  <span v-html="highlightText(result.matchSnippet)"></span>
                </div>
                <div class="result-keywords" v-if="result.keywords?.length">
                  <el-tag
                    v-for="kw in result.keywords.slice(0, 5)"
                    :key="kw"
                    size="small"
                    class="kw-chip"
                    :type="kw.toLowerCase().includes(searchKeyword.toLowerCase()) ? 'warning' : 'info'"
                    effect="plain"
                    round>
                    {{ kw }}
                  </el-tag>
                </div>
              </div>
              <el-icon class="result-arrow"><ArrowRight /></el-icon>
            </div>
          </div>
        </div>
      </div>

      <div class="category-section" :class="{ 'section-blur': hasSearched }">
        <template v-for="(top, topIdx) in categories" :key="top.id">
          <div class="group-header">
            <div
              class="group-icon"
              :style="{
                background: topThemeColors[topIdx % topThemeColors.length].bg,
                color: topThemeColors[topIdx % topThemeColors.length].fg,
              }">
              <span class="group-emoji">{{ top.icon }}</span>
            </div>
            <div class="group-info">
              <h2 class="group-title">{{ top.name }}</h2>
              <span class="group-desc">{{ top.description }}</span>
            </div>
            <div
              class="group-line"
              :style="{ background: `linear-gradient(90deg, ${topThemeColors[topIdx % topThemeColors.length].fg}, transparent)` }"></div>
            <el-button class="group-all-btn" text @click="goToCategory(top.id)">
              查看全部
              <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>

          <div class="cards-grid">
            <div
              v-for="sub in top.children"
              :key="sub.id"
              class="knowledge-card"
              :style="{ '--card-color': topThemeColors[topIdx % topThemeColors.length].fg }"
              @click="goToCategory(sub.id)">
              <div class="card-glow"></div>
              <div class="card-content">
                <div class="card-top">
                  <div
                    class="card-icon"
                    :style="{
                      background: topThemeColors[topIdx % topThemeColors.length].bg,
                      color: topThemeColors[topIdx % topThemeColors.length].fg,
                    }">
                    <span class="cat-emoji">{{ sub.icon }}</span>
                  </div>
                  <el-icon class="card-arrow"><ArrowRight /></el-icon>
                </div>
                <h3 class="card-name">{{ sub.name }}</h3>
                <p class="card-desc">{{ sub.description }}</p>
                <div class="card-footer">
                  <el-tag
                    size="small"
                    :style="{
                      background: topThemeColors[topIdx % topThemeColors.length].bg,
                      color: topThemeColors[topIdx % topThemeColors.length].fg,
                      border: 'none',
                    }">
                    {{ getItemCount(sub.id) }} 个知识点
                  </el-tag>
                  <span class="card-enter">进入 →</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { Search, ArrowRight, Close, ChatDotRound } from '@element-plus/icons-vue';

  const { data: treeData } = await useFetch('/api/knowledge/tree');
  const { data: itemsData } = await useFetch('/api/knowledge/items');

  const categories = computed(() => treeData.value?.data || []);
  const items = computed(() => itemsData.value?.data || []);

  const findSubcategoryById = id => {
    for (const top of categories.value) {
      const found = top.children?.find(c => c.id === id);
      if (found) return { ...found, parentId: top.id, parentName: top.name };
    }
    return null;
  };

  const topThemeColors = [
    { bg: '#409eff20', fg: '#409eff' },
    { bg: '#67c23a20', fg: '#67c23a' },
    { bg: '#e6a23c20', fg: '#e6a23c' },
    { bg: '#f56c6c20', fg: '#f56c6c' },
    { bg: '#90939920', fg: '#606266' },
    { bg: '#8e44ad20', fg: '#8e44ad' },
  ];

  const searchKeyword = ref('');
  const searchResults = ref([]);
  const hasSearched = ref(false);

  const totalCategories = computed(() => {
    let count = 0;
    for (const top of categories.value) count += top.children?.length || 0;
    return count;
  });
  const totalItems = computed(() => items.value.length);
  const practiceCount = computed(() => items.value.filter(item => item.examples).length);
  const getItemCount = catId => items.value.filter(item => item.category === catId).length;

  const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const highlightText = text => {
    if (!text) return '';
    const kw = searchKeyword.value.trim();
    if (!kw) return escapeHtml(text);
    const safe = escapeHtml(text);
    try {
      const re = new RegExp(`(${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      return safe.replace(re, '<mark class="hl-mark">$1</mark>');
    } catch {
      return safe;
    }
  };

  const extractSnippet = (content, keyword) => {
    if (!content || !keyword) return '';
    const idx = content.toLowerCase().indexOf(keyword.toLowerCase());
    if (idx === -1) return content.slice(0, 80);
    const start = Math.max(0, idx - 20);
    const end = Math.min(content.length, idx + keyword.length + 40);
    let snippet = content.slice(start, end);
    if (start > 0) snippet = '...' + snippet;
    if (end < content.length) snippet = snippet + '...';
    return snippet.replace(/\n/g, ' ');
  };

  const calcRelevance = (item, keyword) => {
    let score = 0;
    const title = item.title?.toLowerCase() || '';
    const summary = item.summary?.toLowerCase() || '';
    const content = item.content?.toLowerCase() || '';
    const keywords = (item.keywords || []).map(k => k.toLowerCase());

    if (title.includes(keyword)) score += 50;
    if (keywords.some(k => k === keyword)) score += 40;
    else if (keywords.some(k => k.includes(keyword))) score += 25;
    if (summary.includes(keyword)) score += 20;
    if (content.includes(keyword)) {
      const count = content.split(keyword).length - 1;
      score += Math.min(count * 5, 30);
    }
    return Math.min(score, 100);
  };

  const handleSearch = () => {
    if (!searchKeyword.value.trim()) return;
    const keyword = searchKeyword.value.trim().toLowerCase();
    const results = items.value
      .filter(
        item =>
          item.title.toLowerCase().includes(keyword) ||
          item.content?.toLowerCase().includes(keyword) ||
          item.keywords?.some(k => k.toLowerCase().includes(keyword)) ||
          item.summary?.toLowerCase().includes(keyword)
      )
      .map(item => {
        const sub = findSubcategoryById(item.category);
        return {
          ...item,
          categoryName: sub?.name || item.category,
          parentName: sub?.parentName || '',
          relevance: calcRelevance(item, keyword),
          matchSnippet: extractSnippet(item.content, keyword),
        };
      })
      .sort((a, b) => b.relevance - a.relevance);

    searchResults.value = results;
    hasSearched.value = true;
  };

  const clearSearch = () => {
    searchKeyword.value = '';
    searchResults.value = [];
    hasSearched.value = false;
  };

  const goToCategory = catId => navigateTo(`/category/${catId}`);
  const goToAi = () => navigateTo('/ai');
  const goToItem = result => {
    navigateTo(`/category/${result.category}?item=${result.id}`);
  };
</script>

<style scoped>
  .home-page {
    position: relative;
    min-height: 100vh;
    width: 100%;
    background: #0f0c29;
    background: linear-gradient(180deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
    overflow: hidden;
  }

  .bg-animation {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .bubble {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    animation: float 15s infinite ease-in-out;
  }

  .bubble-1 {
    width: 300px;
    height: 300px;
    top: -100px;
    left: -100px;
    background: rgba(102, 126, 234, 0.15);
    filter: blur(60px);
  }

  .bubble-2 {
    width: 400px;
    height: 400px;
    top: 20%;
    right: -150px;
    background: rgba(118, 75, 162, 0.2);
    filter: blur(80px);
    animation-delay: -5s;
  }

  .bubble-3 {
    width: 250px;
    height: 250px;
    bottom: 10%;
    left: 20%;
    background: rgba(255, 111, 97, 0.1);
    filter: blur(60px);
    animation-delay: -10s;
  }

  .bubble-4 {
    width: 350px;
    height: 350px;
    bottom: -100px;
    right: 10%;
    background: rgba(64, 158, 255, 0.12);
    filter: blur(70px);
    animation-delay: -7s;
  }

  @keyframes float {
    0%,
    100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(30px, -30px) scale(1.1);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.95);
    }
  }

  .hero-section {
    position: relative;
    z-index: 2;
    padding: 100px 20px 80px;
    text-align: center;
    color: #fff;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 18px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 50px;
    font-size: 13px;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 30px;
    backdrop-filter: blur(10px);
  }

  .badge-dot {
    width: 8px;
    height: 8px;
    background: #52c41a;
    border-radius: 50%;
    box-shadow: 0 0 10px #52c41a;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }

  .hero-title {
    font-size: 72px;
    font-weight: 900;
    margin: 0 0 16px;
    letter-spacing: 2px;
    line-height: 1.1;
  }

  .title-gradient {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6f61 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradientShift 5s ease infinite;
    background-size: 200% 200%;
  }

  @keyframes gradientShift {
    0%,
    100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  .title-outline {
    margin-left: 16px;
    color: transparent;
    -webkit-text-stroke: 1px rgba(255, 255, 255, 0.5);
  }

  .hero-subtitle {
    font-size: 20px;
    margin: 0 0 48px;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 300;
  }

  .search-box {
    max-width: 600px;
    margin: 0 auto 48px;
    display: flex;
    gap: 12px;
    background: rgba(255, 255, 255, 0.08);
    padding: 8px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(20px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  }

  .search-box :deep(.el-input__wrapper) {
    background: transparent !important;
    box-shadow: none !important;
  }

  .search-box :deep(.el-input__inner) {
    color: #fff !important;
  }

  .search-box :deep(.el-input__inner::placeholder) {
    color: rgba(255, 255, 255, 0.5) !important;
  }

  .search-box :deep(.el-icon) {
    color: rgba(255, 255, 255, 0.6) !important;
  }

  .search-box .el-button {
    border-radius: 10px;
    font-weight: 600;
    padding: 0 28px;
  }

  .ai-entry {
    display: flex;
    justify-content: center;
    margin-top: -20px;
    margin-bottom: 28px;
  }

  .ai-entry-btn {
    background: rgba(255, 255, 255, 0.08) !important;
    border: 1px solid rgba(255, 255, 255, 0.2) !important;
    color: #fff !important;
    border-radius: 999px !important;
    padding: 0 26px !important;
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
    font-weight: 600;
  }

  .ai-entry-btn:hover {
    background: linear-gradient(135deg, #667eea, #764ba2) !important;
    border-color: transparent !important;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  }

  .ai-entry-btn :deep(.el-icon) {
    margin-right: 6px;
    font-size: 16px;
  }

  .hero-stats {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 40px;
    margin-top: 20px;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .stat-number {
    font-size: 36px;
    font-weight: 800;
    background: linear-gradient(135deg, #667eea, #764ba2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .stat-label {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 4px;
  }

  .stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(255, 255, 255, 0.15);
  }

  .content-section {
    position: relative;
    z-index: 2;
    background: linear-gradient(180deg, rgba(240, 242, 245, 0) 0%, #f0f2f5 80px);
    padding: 60px 20px 80px;
    min-height: auto;
  }

  .category-section {
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 48px;
  }

  .group-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }

  .group-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .group-emoji {
    font-size: 26px;
  }

  .group-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .group-title {
    font-size: 24px;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }

  .group-desc {
    color: #6b7280;
    font-size: 13px;
  }

  .group-line {
    flex: 1;
    height: 2px;
    margin-left: 20px;
    opacity: 0.4;
    border-radius: 2px;
  }

  .group-all-btn {
    font-size: 13px !important;
    font-weight: 500 !important;
    padding: 0 8px !important;
  }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 24px;
  }

  .knowledge-card {
    position: relative;
    background: #fff;
    border-radius: 18px;
    padding: 2px;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }

  .knowledge-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 18px;
    padding: 2px;
    background: linear-gradient(135deg, transparent, var(--card-color), transparent);
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.4s;
  }

  .knowledge-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  }

  .knowledge-card:hover::before {
    opacity: 1;
  }

  .knowledge-card:hover .card-arrow {
    transform: translateX(6px);
    color: var(--card-color);
  }

  .knowledge-card:hover .card-enter {
    opacity: 1;
  }

  .card-glow {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, var(--card-color) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.5s;
    pointer-events: none;
  }

  .knowledge-card:hover .card-glow {
    opacity: 0.08;
  }

  .card-content {
    position: relative;
    z-index: 1;
    background: #fff;
    border-radius: 16px;
    padding: 28px 24px;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .card-icon {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.4s;
  }

  .cat-emoji {
    font-size: 24px;
  }

  .knowledge-card:hover .card-icon {
    transform: scale(1.1) rotate(-5deg);
  }

  .card-arrow {
    color: #d1d5db;
    transition: all 0.3s;
    font-size: 18px;
  }

  .card-name {
    font-size: 22px;
    font-weight: 700;
    color: #1f2937;
    margin: 0 0 10px;
  }

  .card-desc {
    color: #6b7280;
    font-size: 14px;
    margin: 0 0 20px;
    line-height: 1.6;
    flex: 1;
  }

  .card-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-enter {
    color: var(--card-color);
    font-size: 13px;
    font-weight: 600;
    opacity: 0;
    transition: opacity 0.3s;
  }

  .search-section {
    margin-bottom: 48px;
    animation: fadeInUp 0.4s ease;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .search-results-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .results-count {
    font-size: 14px;
    color: #94a3b8;
  }

  .count-num {
    color: #60a5fa;
    font-weight: 700;
    font-size: 16px;
    margin: 0 4px;
  }

  .count-kw {
    color: #fbbf24;
    font-weight: 600;
  }

  .clear-search-btn {
    color: #94a3b8 !important;
    font-size: 13px;
  }

  .clear-search-btn:hover {
    color: #f87171 !important;
  }

  .search-results {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .search-result-item {
    background: #1e1b2e;
    border: 1px solid #2d2a40;
    border-radius: 14px;
    padding: 22px 24px;
    cursor: pointer;
    transition: all 0.25s ease;
    position: relative;
    overflow: hidden;
  }

  .search-result-item::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, #6366f1, #8b5cf6);
    transform: scaleY(0);
    transition: transform 0.25s ease;
  }

  .search-result-item:hover {
    border-color: #6366f1;
    transform: translateX(4px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.15);
  }

  .search-result-item:hover::before {
    transform: scaleY(1);
  }

  .result-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
  }

  .result-main {
    flex: 1;
    min-width: 0;
  }

  .result-meta {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
  }

  .result-cat-tag {
    background: rgba(99, 102, 241, 0.15);
    color: #a5b4fc;
    border: 1px solid rgba(99, 102, 241, 0.3);
  }

  .result-relevance {
    font-size: 12px;
    color: #64748b;
    font-weight: 500;
  }

  .result-title {
    margin: 0 0 8px;
    font-size: 18px;
    font-weight: 700;
    color: #e2e8f0;
    line-height: 1.4;
  }

  .result-summary {
    margin: 0 0 10px;
    font-size: 13.5px;
    color: #94a3b8;
    line-height: 1.6;
  }

  .result-match {
    font-size: 12.5px;
    color: #64748b;
    line-height: 1.6;
    background: rgba(15, 23, 42, 0.4);
    padding: 8px 12px;
    border-radius: 8px;
    margin-bottom: 10px;
  }

  .match-label {
    color: #475569;
  }

  .result-keywords {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .kw-chip {
    font-size: 11px !important;
    height: 22px !important;
    padding: 0 8px !important;
  }

  .result-arrow {
    font-size: 20px;
    color: #475569;
    flex-shrink: 0;
    transition: all 0.25s ease;
  }

  .search-result-item:hover .result-arrow {
    color: #818cf8;
    transform: translateX(4px);
  }

  :deep(.hl-mark) {
    background: rgba(251, 191, 36, 0.25);
    color: #fde68a;
    padding: 0 3px;
    border-radius: 3px;
    font-weight: 600;
  }

  .search-empty {
    padding: 60px 0;
  }

  .section-blur {
    opacity: 0.4;
    pointer-events: none;
    filter: blur(2px);
    transition: all 0.3s;
  }
</style>
