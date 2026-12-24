<template>
  <div class="category-page">
    <div class="page-header">
      <el-button text @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        返回
      </el-button>
      <div class="header-info">
        <span class="cat-emoji">{{ topCategory?.icon || categoryData?.icon }}</span>
        <h1>{{ topCategory?.name || categoryData?.name }}</h1>
        <el-tag v-if="topCategory && !isTopLevel" type="info" effect="plain">{{ categoryData?.icon }} {{ categoryData?.name }}</el-tag>
        <el-tag v-else>{{ categoryData?.description }}</el-tag>
      </div>
      <div class="search-area">
        <el-input v-model="filterKeyword" placeholder="搜索知识点..." clearable size="default">
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
    </div>

    <div class="page-content">
      <div class="list-sidebar">
        <div v-if="isTopLevel && subcategories.length > 0" class="subcat-section">
          <div class="subcat-header">
            <span>子分类</span>
          </div>
          <div class="subcat-tabs">
            <div
              v-for="sub in subcategories"
              :key="sub.id"
              class="subcat-tab"
              :class="{ active: activeSubId === sub.id }"
              @click="switchSubcategory(sub.id)">
              <span class="subcat-icon">{{ sub.icon }}</span>
              <span class="subcat-name">{{ sub.name }}</span>
              <el-badge :value="getSubItemCount(sub.id)" class="subcat-badge" />
            </div>
          </div>
        </div>

        <div class="list-header">
          <span>知识目录</span>
          <el-badge :value="filteredItems.length" type="primary" />
        </div>
        <el-scrollbar height="calc(100vh - 200px)">
          <div v-if="filteredItems.length > 0" class="item-list">
            <div
              v-for="item in filteredItems"
              :key="item.id"
              class="list-item"
              :class="{ active: currentItemId === item.id }"
              @click="selectItem(item)">
              <div class="item-title">{{ item.title }}</div>
              <el-tag v-if="item.examples" size="small" type="success">实践</el-tag>
            </div>
          </div>
          <div v-else class="list-empty">
            <el-empty description="暂无知识点" :image-size="60" />
          </div>
        </el-scrollbar>
      </div>

      <div class="content-main">
        <div v-if="currentItem" class="item-detail">
          <div class="detail-header">
            <div class="detail-title">
              <span class="title-accent"></span>
              <h2>{{ currentItem.title }}</h2>
              <el-tag :type="currentItem.examples ? 'success' : 'primary'" effect="dark" round>
                {{ currentItem.examples ? '可实践' : '理论' }}
              </el-tag>
            </div>
            <el-button v-if="currentItem.examples" type="primary" @click="showPracticeDialog = true">
              <el-icon><Edit /></el-icon>
              试一试
            </el-button>
          </div>

          <div v-if="currentItem.summary" class="item-summary">
            <el-icon class="summary-icon"><InfoFilled /></el-icon>
            <p>{{ currentItem.summary }}</p>
          </div>

          <div class="detail-content md-content" v-html="renderedContent"></div>

          <div v-if="currentItem.examples" class="examples-block">
            <div class="block-header">
              <div class="block-title">
                <span class="block-icon" style="background: #67c23a20; color: #67c23a">
                  <el-icon><MagicStick /></el-icon>
                </span>
                <h3>示例代码</h3>
              </div>
              <el-button text class="copy-btn" @click="copyExample">
                <el-icon><CopyDocument /></el-icon>
                {{ copied ? '已复制' : '复制' }}
              </el-button>
            </div>
            <pre class="example-code"><code>{{ currentItem.examples }}</code></pre>
          </div>

          <div v-if="currentItem.keywords?.length" class="keywords-block">
            <div class="block-header">
              <div class="block-title">
                <span class="block-icon" style="background: #e6a23c20; color: #e6a23c">
                  <el-icon><PriceTag /></el-icon>
                </span>
                <h3>关键词</h3>
              </div>
            </div>
            <div class="keywords">
              <el-tag v-for="kw in currentItem.keywords" :key="kw" size="default" class="kw-tag" effect="plain" round>{{ kw }}</el-tag>
            </div>
          </div>

          <div class="nav-footer">
            <button
              class="nav-btn nav-prev"
              :disabled="!prevItem"
              :class="{ 'is-disabled': !prevItem }"
              @click="prevItem && selectItem(prevItem)">
              <el-icon class="nav-arrow"><ArrowLeft /></el-icon>
              <div class="nav-text">
                <span class="nav-label">上一节</span>
                <span class="nav-title">{{ prevItem ? prevItem.title : '没有了' }}</span>
              </div>
            </button>
            <button
              class="nav-btn nav-next"
              :disabled="!nextItem"
              :class="{ 'is-disabled': !nextItem }"
              @click="nextItem && selectItem(nextItem)">
              <div class="nav-text">
                <span class="nav-label">下一节</span>
                <span class="nav-title">{{ nextItem ? nextItem.title : '没有了' }}</span>
              </div>
              <el-icon class="nav-arrow"><ArrowRight /></el-icon>
            </button>
          </div>
        </div>
        <div v-else class="empty-detail">
          <el-empty description="请从左侧选择一个知识点" />
        </div>
      </div>
    </div>

    <el-dialog v-model="showPracticeDialog" :title="`试一试 - ${currentItem?.title}`" width="900px" destroy-on-close>
      <div class="practice-container">
        <div class="practice-tip">
          <el-alert type="info" :closable="false">
            <template #title>提示：请修改下方代码并点击运行查看结果</template>
          </el-alert>
        </div>
        <div class="code-editor">
          <div class="editor-toolbar">
            <span>代码编辑</span>
            <el-button size="small" @click="resetCode">重置</el-button>
          </div>
          <el-input v-model="practiceCode" type="textarea" :rows="12" placeholder="请输入代码..." class="code-textarea" />
        </div>
        <div class="code-actions">
          <el-button type="primary" :loading="running" @click="runCode">
            <el-icon><VideoPlay /></el-icon>
            运行
          </el-button>
        </div>
        <div v-if="runResult" class="run-result">
          <div class="result-toolbar">
            <span>运行结果</span>
            <el-tag :type="runResult.success ? 'success' : 'danger'">
              {{ runResult.success ? '成功' : '错误' }}
            </el-tag>
          </div>
          <pre :class="{ 'error-output': !runResult.success }">{{ runResult.output }}</pre>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted, nextTick } from 'vue';
  import { ArrowLeft, ArrowRight, Search, Edit, VideoPlay, InfoFilled, MagicStick, CopyDocument, PriceTag } from '@element-plus/icons-vue';

  const route = useRoute();
  const router = useRouter();

  const { data: treeData } = await useFetch('/api/knowledge/tree');
  const { data: itemsData } = await useFetch('/api/knowledge/items');

  const topCategories = computed(() => treeData.value?.data || []);
  const items = computed(() => itemsData.value?.data || []);

  const findTopCategoryById = id => topCategories.value.find(c => c.id === id);

  const findSubcategoryById = id => {
    for (const top of topCategories.value) {
      const found = top.children?.find(c => c.id === id);
      if (found) return { ...found, parentId: top.id, parentName: top.name };
    }
    return null;
  };

  const categoryId = computed(() => route.params.id);

  const filterKeyword = ref('');
  const showPracticeDialog = ref(false);
  const practiceCode = ref('');
  const running = ref(false);
  const runResult = ref(null);
  const currentItemId = ref(null);
  const copied = ref(false);

  const isTopLevel = computed(() => {
    return !!findTopCategoryById(categoryId.value);
  });

  const topCategory = computed(() => {
    if (isTopLevel.value) {
      return findTopCategoryById(categoryId.value);
    }
    const sub = findSubcategoryById(categoryId.value);
    if (sub) {
      return findTopCategoryById(sub.parentId);
    }
    return null;
  });

  const activeSubId = computed(() => {
    if (!isTopLevel.value) return categoryId.value;
    return null;
  });

  const subcategories = computed(() => {
    if (!topCategory.value) return [];
    return topCategory.value.children;
  });

  const categoryData = computed(() => {
    if (isTopLevel.value) return topCategory.value;
    return findSubcategoryById(categoryId.value);
  });

  const filteredItems = computed(() => {
    let list;
    if (isTopLevel.value) {
      const childIds = topCategory.value?.children.map(c => c.id) || [];
      list = items.value.filter(item => childIds.includes(item.category));
    } else {
      list = items.value.filter(item => item.category === categoryId.value);
    }
    if (!filterKeyword.value) return list;
    const keyword = filterKeyword.value.toLowerCase();
    return list.filter(
      item =>
        item.title.toLowerCase().includes(keyword) ||
        item.content?.toLowerCase().includes(keyword) ||
        item.summary?.toLowerCase().includes(keyword)
    );
  });

  const currentItem = computed(() => {
    if (!currentItemId.value) return null;
    return items.value.find(item => item.id === currentItemId.value);
  });

  const currentIndex = computed(() => {
    return filteredItems.value.findIndex(item => item.id === currentItemId.value);
  });

  const prevItem = computed(() => {
    const idx = currentIndex.value;
    if (idx <= 0) return null;
    return filteredItems.value[idx - 1];
  });

  const nextItem = computed(() => {
    const idx = currentIndex.value;
    if (idx < 0 || idx >= filteredItems.value.length - 1) return null;
    return filteredItems.value[idx + 1];
  });

  const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const parseInline = text => {
    let s = escapeHtml(text);
    s = s.replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    return s;
  };

  const renderMarkdown = text => {
    if (!text) return '';
    const lines = text.split('\n');
    let html = '';
    let inCode = false;
    let codeBuf = '';
    let inList = false;
    let listTag = '';

    const closeList = () => {
      if (inList) {
        html += listTag === 'ol' ? '</ol>' : '</ul>';
        inList = false;
      }
    };

    for (const raw of lines) {
      const line = raw;
      const trimmed = line.trim();

      if (trimmed.startsWith('```')) {
        if (inCode) {
          html += `<pre class="md-code"><code>${escapeHtml(codeBuf)}</code></pre>`;
          codeBuf = '';
          inCode = false;
        } else {
          closeList();
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        codeBuf += line + '\n';
        continue;
      }

      const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch) {
        closeList();
        const level = Math.min(headingMatch[1].length + 1, 6);
        html += `<h${level}>${parseInline(headingMatch[2])}</h${level}>`;
        continue;
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        if (!inList || listTag !== 'ol') {
          closeList();
          html += '<ol class="md-ol">';
          inList = true;
          listTag = 'ol';
        }
        html += `<li>${parseInline(trimmed.replace(/^\d+\.\s+/, ''))}</li>`;
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        if (!inList || listTag !== 'ul') {
          closeList();
          html += '<ul class="md-ul">';
          inList = true;
          listTag = 'ul';
        }
        html += `<li>${parseInline(trimmed.replace(/^[-*]\s+/, ''))}</li>`;
        continue;
      }

      if (trimmed === '') {
        closeList();
        continue;
      }

      closeList();
      html += `<p class="md-p">${parseInline(trimmed)}</p>`;
    }
    closeList();
    if (inCode) {
      html += `<pre class="md-code"><code>${escapeHtml(codeBuf)}</code></pre>`;
    }
    return html;
  };

  const renderedContent = computed(() => renderMarkdown(currentItem.value?.content));

  const copyExample = async () => {
    if (!currentItem.value?.examples) return;
    try {
      await navigator.clipboard.writeText(currentItem.value.examples);
      copied.value = true;
      setTimeout(() => (copied.value = false), 1500);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = currentItem.value.examples;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      copied.value = true;
      setTimeout(() => (copied.value = false), 1500);
    }
  };

  const selectItem = item => {
    currentItemId.value = item.id;
    if (typeof item.examples === 'string') {
      practiceCode.value = item.examples;
    } else {
      practiceCode.value = '';
    }
    runResult.value = null;
    try {
      router.replace({ query: { ...route.query, item: item.id } });
    } catch {}
  };

  const goBack = () => {
    if (!isTopLevel.value && topCategory.value) {
      router.push(`/category/${topCategory.value.id}`);
    } else {
      router.push('/');
    }
  };

  const switchSubcategory = subId => {
    router.push(`/category/${subId}`);
  };

  const getSubItemCount = subId => {
    return items.value.filter(item => item.category === subId).length;
  };

  const resetCode = () => {
    if (currentItem.value && typeof currentItem.value.examples === 'string') {
      practiceCode.value = currentItem.value.examples;
    }
    runResult.value = null;
  };

  const runCode = async () => {
    if (!practiceCode.value.trim()) {
      runResult.value = { success: false, output: '请先输入代码' };
      return;
    }

    running.value = true;
    runResult.value = null;

    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const cid = String(categoryId.value || '').toLowerCase();

      if (cid.includes('css') || cid.includes('html')) {
        runResult.value = {
          success: true,
          output: '[浏览器预览] 代码已准备就绪，可在浏览器中查看效果\n\n请将代码保存为.html文件在浏览器中打开',
        };
      } else if (cid.includes('js') || cid.includes('javascript') || cid.includes('nodejs')) {
        const logs = [];
        const originalLog = console.log;
        console.log = (...args) => logs.push(args.join(' '));
        try {
          eval(practiceCode.value);
          console.log = originalLog;
          runResult.value = { success: true, output: logs.join('\n') || '代码执行完成，无输出' };
        } catch (e) {
          console.log = originalLog;
          runResult.value = { success: false, output: e.message };
        }
      } else if (cid.includes('python') || cid.includes('php') || cid.includes('mysql') || cid.includes('mongo')) {
        runResult.value = {
          success: true,
          output: `[${cid.toUpperCase()} 环境] 代码模拟运行\n\n${practiceCode.value}\n\n--- 运行完成 ---`,
        };
      } else if (cid.includes('git') || cid.includes('docker')) {
        runResult.value = {
          success: true,
          output: `[${cid.toUpperCase()} 命令] 请在实际终端中运行以下命令\n\n${practiceCode.value}`,
        };
      } else {
        runResult.value = { success: true, output: '代码已保存: ' + practiceCode.value.substring(0, 50) + '...' };
      }
    } catch (e) {
      runResult.value = { success: false, output: e.message };
    }

    running.value = false;
  };

  onMounted(async () => {
    await nextTick();

    const itemId = route.query.item;

    if (itemId) {
      currentItemId.value = itemId;
    } else if (filteredItems.value.length > 0) {
      const firstItem = filteredItems.value[0];
      currentItemId.value = firstItem.id;
      if (typeof firstItem.examples === 'string') {
        practiceCode.value = firstItem.examples;
      }
    }
  });
</script>

<style scoped>
  .category-page {
    min-height: 100vh;
    background: #f0f2f5;
  }

  .page-header {
    background: #fff;
    padding: 16px 24px;
    border-bottom: 1px solid #eee;
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .header-info {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  }

  .header-info h1 {
    margin: 0;
    font-size: 20px;
  }

  .cat-emoji {
    font-size: 24px;
  }

  .search-area {
    width: 280px;
  }

  .page-content {
    display: flex;
    height: calc(100vh - 65px);
  }

  .list-sidebar {
    width: 300px;
    background: #fff;
    border-right: 1px solid #eee;
    padding: 16px;
  }

  .list-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    font-weight: 600;
    color: #1f2937;
  }

  .subcat-section {
    margin-bottom: 20px;
    padding-bottom: 16px;
    border-bottom: 1px dashed #e5e7eb;
  }

  .subcat-header {
    font-size: 12px;
    font-weight: 600;
    color: #9ca3af;
    margin-bottom: 10px;
    letter-spacing: 0.5px;
  }

  .subcat-tabs {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 280px;
    overflow-y: auto;
  }

  .subcat-tab {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 13px;
    color: #4b5563;
  }

  .subcat-tab:hover {
    background: #f5f7fa;
  }

  .subcat-tab.active {
    background: linear-gradient(135deg, #eef2ff 0%, #f0f5ff 100%);
    color: #6366f1;
    font-weight: 600;
  }

  .subcat-icon {
    font-size: 16px;
  }

  .subcat-name {
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .subcat-badge :deep(.el-badge__content) {
    font-size: 10px;
    height: 16px;
    line-height: 16px;
    padding: 0 5px;
  }

  .item-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .list-empty {
    padding: 40px 0;
  }

  .list-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid transparent;
  }

  .list-item:hover {
    background: #f5f7fa;
  }

  .list-item.active {
    background: #ecf5ff;
    border-color: #409eff;
  }

  .item-title {
    font-size: 14px;
    color: #303133;
  }

  .list-item.active .item-title {
    color: #409eff;
    font-weight: 500;
  }

  .content-main {
    flex: 1;
    padding: 24px;
    overflow-y: auto;
  }

  .item-detail {
    background: #fff;
    border-radius: 16px;
    padding: 36px 40px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
    border: 1px solid #ebeef5;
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

  .detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 28px;
    padding-bottom: 20px;
    border-bottom: 1px dashed #e4e7ed;
  }

  .detail-title {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .title-accent {
    width: 5px;
    height: 28px;
    border-radius: 3px;
    background: linear-gradient(180deg, #667eea, #764ba2);
  }

  .detail-title h2 {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    color: #1f2937;
    letter-spacing: 0.5px;
  }

  .item-summary {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    background: linear-gradient(135deg, #f0f5ff 0%, #f6f0ff 100%);
    border-left: 4px solid #667eea;
    border-radius: 10px;
    padding: 16px 20px;
    margin-bottom: 28px;
    color: #4b5563;
    font-size: 15px;
    line-height: 1.8;
  }

  .summary-icon {
    color: #667eea;
    font-size: 20px;
    margin-top: 3px;
    flex-shrink: 0;
  }

  .item-summary p {
    margin: 0;
  }

  .detail-content {
    color: #374151;
    font-size: 15px;
    line-height: 1.85;
  }

  .detail-content :deep(h2),
  .detail-content :deep(h3),
  .detail-content :deep(h4) {
    color: #1f2937;
    font-weight: 700;
    margin: 28px 0 14px;
    padding-left: 12px;
    border-left: 4px solid #667eea;
    line-height: 1.4;
  }

  .detail-content :deep(h2) {
    font-size: 20px;
  }

  .detail-content :deep(h3) {
    font-size: 18px;
  }

  .detail-content :deep(h4) {
    font-size: 16px;
  }

  .detail-content :deep(.md-p) {
    margin: 0 0 16px;
  }

  .detail-content :deep(strong) {
    color: #1f2937;
    font-weight: 600;
    background: linear-gradient(180deg, transparent 60%, #fef3c7 60%);
    padding: 0 2px;
  }

  .detail-content :deep(.md-inline-code) {
    background: #f3f4f6;
    color: #e11d48;
    padding: 2px 8px;
    border-radius: 5px;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 13.5px;
    border: 1px solid #e5e7eb;
  }

  .detail-content :deep(.md-ol),
  .detail-content :deep(.md-ul) {
    margin: 0 0 18px;
    padding-left: 28px;
  }

  .detail-content :deep(.md-ol) {
    list-style: decimal;
  }

  .detail-content :deep(.md-ul) {
    list-style: disc;
  }

  .detail-content :deep(li) {
    margin-bottom: 8px;
    line-height: 1.8;
  }

  .detail-content :deep(.md-code) {
    background: #1e293b;
    color: #e2e8f0;
    padding: 18px 20px;
    border-radius: 10px;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 13.5px;
    line-height: 1.7;
    overflow-x: auto;
    margin: 18px 0;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.05);
  }

  .examples-block {
    margin-top: 32px;
  }

  .block-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .block-title {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .block-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }

  .block-title h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #1f2937;
  }

  .copy-btn {
    color: #6b7280 !important;
    font-size: 13px;
  }

  .example-code {
    position: relative;
    background: #0f172a;
    color: #e2e8f0;
    border-radius: 12px;
    padding: 20px 22px;
    margin: 0;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 13.5px;
    line-height: 1.75;
    overflow-x: auto;
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
    border: 1px solid #1e293b;
  }

  .example-code::before {
    content: '';
    position: absolute;
    top: 12px;
    left: 16px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #ff5f56;
    box-shadow:
      18px 0 0 #ffbd2e,
      36px 0 0 #27c93f;
  }

  .example-code code {
    display: block;
    margin-top: 8px;
    white-space: pre;
  }

  .keywords-block {
    margin-top: 32px;
  }

  .keywords {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .kw-tag {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    color: #92400e;
    border: 1px solid #fcd34d;
    font-weight: 500;
    padding: 0 12px !important;
    height: 28px !important;
    transition: all 0.2s;
  }

  .kw-tag:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(251, 191, 36, 0.3);
  }

  .nav-footer {
    display: flex;
    gap: 16px;
    margin-top: 40px;
    padding-top: 28px;
    border-top: 1px dashed #e4e7ed;
  }

  .nav-btn {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: #fff;
    border: 1.5px solid #e5e7eb;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.25s ease;
    text-align: left;
    font-family: inherit;
  }

  .nav-btn:not(.is-disabled):hover {
    border-color: #667eea;
    background: linear-gradient(135deg, #f5f3ff 0%, #eef2ff 100%);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.15);
  }

  .nav-btn.is-disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .nav-btn.nav-next {
    flex-direction: row-reverse;
    text-align: right;
  }

  .nav-arrow {
    font-size: 22px;
    color: #667eea;
    flex-shrink: 0;
    transition: transform 0.25s ease;
  }

  .nav-btn:not(.is-disabled):hover .nav-arrow {
    transform: scale(1.15);
  }

  .nav-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    flex: 1;
  }

  .nav-label {
    font-size: 12px;
    color: #9ca3af;
    font-weight: 500;
    letter-spacing: 0.5px;
  }

  .nav-title {
    font-size: 15px;
    font-weight: 600;
    color: #1f2937;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .nav-btn:not(.is-disabled):hover .nav-title {
    color: #667eea;
  }

  .empty-detail {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .practice-container {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .code-editor {
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    overflow: hidden;
  }

  .editor-toolbar {
    background: #f5f7fa;
    padding: 8px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #606266;
  }

  .code-textarea {
    border: none;
  }

  .code-textarea :deep(.el-textarea__inner) {
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 13px;
    line-height: 1.6;
  }

  .code-actions {
    display: flex;
    justify-content: center;
  }

  .run-result {
    border: 1px solid #dcdfe6;
    border-radius: 8px;
    overflow: hidden;
  }

  .result-toolbar {
    background: #f5f7fa;
    padding: 8px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: #606266;
  }

  .run-result pre {
    margin: 0;
    padding: 16px;
    background: #1e1e1e;
    color: #d4d4d4;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre-wrap;
    max-height: 200px;
    overflow-y: auto;
  }

  .error-output {
    color: #f48771;
  }
</style>
