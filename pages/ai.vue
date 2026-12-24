<template>
  <div class="ai-page">
    <div class="ai-container">
      <div class="ai-header">
        <div class="ai-title">
          <span class="ai-avatar">AI</span>
          <div class="ai-title-text">
            <h2>AI 智能问答</h2>
            <p>联网检索资料，给出问题分析与可落地方案</p>
          </div>
        </div>
        <div class="ai-actions">
          <el-switch v-model="enableSearch" active-text="联网搜索" inline-prompt />
          <el-button text @click="clearMessages">
            <el-icon><Delete /></el-icon>
            清空
          </el-button>
        </div>
      </div>

      <div ref="scrollRef" class="ai-messages" @scroll="handleScroll">
        <div v-if="messages.length === 0" class="welcome">
          <div class="welcome-icon">✨</div>
          <h3>有什么安全或技术问题？</h3>
          <p>输入问题，AI 将联网检索资料并给出分析与解决方案</p>
          <div class="suggestions">
            <div v-for="s in suggestions" :key="s" class="suggestion-chip" @click="fillSuggestion(s)">{{ s }}</div>
          </div>
        </div>

        <div v-for="(msg, idx) in messages" :key="idx" class="msg-row" :class="msg.role">
          <template v-if="msg.role === 'user'">
            <div class="msg-bubble user-bubble">{{ msg.content }}</div>
          </template>
          <template v-else>
            <div class="msg-avatar">AI</div>
            <div class="msg-bubble ai-bubble">
              <div v-if="msg.sources?.length" class="sources">
                <span class="sources-label">参考来源</span>
                <a v-for="(src, i) in msg.sources" :key="i" :href="src.url" target="_blank" rel="noopener" class="source-chip">
                  <el-icon><Link /></el-icon>
                  <span class="source-title">{{ src.title || src.url }}</span>
                </a>
              </div>

              <div v-if="msg.content" class="md-body" v-html="renderMarkdown(msg.content)"></div>

              <div v-if="msg.status && !msg.content" class="status-line">
                <el-icon class="is-loading"><Loading /></el-icon>
                <span>{{ msg.status }}</span>
              </div>

              <div v-if="msg.error" class="error-line">
                <el-icon><Warning /></el-icon>
                <span>{{ msg.error }}</span>
              </div>

              <div v-if="msg.content && !msg.loading" class="msg-tools">
                <el-button text size="small" @click="copyAnswer(msg.content)">
                  <el-icon><DocumentCopy /></el-icon>
                  复制
                </el-button>
              </div>
            </div>
          </template>
        </div>
      </div>

      <div class="ai-input-area">
        <el-input
          v-model="input"
          type="textarea"
          :rows="2"
          resize="none"
          placeholder="输入你的问题，Enter 发送 / Shift+Enter 换行"
          :disabled="loading"
          @keydown="handleKeydown" />
        <div class="input-actions">
          <el-button v-if="loading" type="danger" plain @click="stopGenerate">
            <el-icon><VideoPause /></el-icon>
            停止
          </el-button>
          <el-button v-else type="primary" :disabled="!input.trim() || loading" @click="send">
            <el-icon><Promotion /></el-icon>
            发送
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, nextTick } from 'vue';
  import { Promotion, Loading, Link, Warning, DocumentCopy, Delete, VideoPause } from '@element-plus/icons-vue';
  import { ElMessage } from 'element-plus';
  import { renderMarkdown } from '~/composables/useMarkdown';
  import { useAiChat } from '~/composables/useAiChat';

  const { ask } = useAiChat();

  const messages = ref([]);
  const input = ref('');
  const loading = ref(false);
  const enableSearch = ref(true);
  const scrollRef = ref(null);
  const stickToBottom = ref(true);
  let abortController = null;

  const suggestions = [
    '如何防范 SQL 注入攻击？',
    '公司邮箱收到钓鱼邮件该怎么处理？',
    '如何给团队制定密码安全策略？',
    'DDoS 攻击的应急处置流程是什么？',
  ];

  const scrollToBottom = () => {
    nextTick(() => {
      if (scrollRef.value) scrollRef.value.scrollTop = scrollRef.value.scrollHeight;
    });
  };

  const handleScroll = () => {
    const el = scrollRef.value;
    if (!el) return;
    stickToBottom.value = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  const fillSuggestion = s => {
    input.value = s;
  };

  const clearMessages = () => {
    messages.value = [];
  };

  const copyAnswer = async text => {
    try {
      await navigator.clipboard.writeText(text);
      ElMessage.success('已复制到剪贴板');
    } catch {
      ElMessage.warning('复制失败，请手动选择');
    }
  };

  const stopGenerate = () => {
    abortController?.abort();
    loading.value = false;
    const last = messages.value[messages.value.length - 1];
    if (last && last.role === 'assistant') {
      last.loading = false;
      last.status = '';
    }
  };

  const send = async () => {
    const question = input.value.trim();
    if (!question || loading.value) return;

    messages.value.push({ role: 'user', content: question });
    const aiMsg = { role: 'assistant', content: '', sources: [], status: '', error: '', loading: true };
    messages.value.push(aiMsg);
    input.value = '';
    loading.value = true;
    stickToBottom.value = true;
    scrollToBottom();

    abortController = new AbortController();

    try {
      await ask({
        question,
        search: enableSearch.value,
        signal: abortController.signal,
        onStatus: m => {
          aiMsg.status = m;
          if (stickToBottom.value) scrollToBottom();
        },
        onSources: s => {
          aiMsg.sources = s;
          if (stickToBottom.value) scrollToBottom();
        },
        onDelta: chunk => {
          aiMsg.content += chunk;
          if (stickToBottom.value) scrollToBottom();
        },
        onError: m => {
          aiMsg.error = m;
          aiMsg.loading = false;
          aiMsg.status = '';
        },
        onDone: () => {
          aiMsg.loading = false;
          aiMsg.status = '';
        },
      });
    } catch (e) {
      if (e.name !== 'AbortError') {
        aiMsg.error = e.message || '请求失败，请检查网络或服务配置';
      }
      aiMsg.loading = false;
      aiMsg.status = '';
    } finally {
      loading.value = false;
      abortController = null;
      if (stickToBottom.value) scrollToBottom();
    }
  };

  const handleKeydown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };
</script>

<style scoped>
  .ai-page {
    min-height: calc(100vh - 57px);
    background: #f5f7fb;
    padding: 24px 16px;
    display: flex;
    justify-content: center;
  }

  .ai-container {
    width: 100%;
    max-width: 860px;
    display: flex;
    flex-direction: column;
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 8px 32px rgba(31, 41, 55, 0.08);
    overflow: hidden;
  }

  .ai-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 24px;
    border-bottom: 1px solid #eef0f5;
    background: linear-gradient(135deg, #667eea10, #764ba210);
  }

  .ai-title {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .ai-avatar {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 15px;
    letter-spacing: 1px;
  }

  .ai-title-text h2 {
    margin: 0;
    font-size: 18px;
    color: #1f2937;
  }

  .ai-title-text p {
    margin: 2px 0 0;
    font-size: 12.5px;
    color: #6b7280;
  }

  .ai-actions {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .ai-messages {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
    min-height: 420px;
    max-height: calc(100vh - 280px);
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .welcome {
    text-align: center;
    padding: 48px 20px;
    color: #6b7280;
  }

  .welcome-icon {
    font-size: 44px;
    margin-bottom: 12px;
  }

  .welcome h3 {
    margin: 0 0 8px;
    color: #1f2937;
    font-size: 20px;
  }

  .welcome p {
    margin: 0 0 24px;
    font-size: 13.5px;
  }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
  }

  .suggestion-chip {
    padding: 8px 16px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 999px;
    font-size: 13px;
    color: #4b5563;
    cursor: pointer;
    transition: all 0.2s;
  }

  .suggestion-chip:hover {
    border-color: #667eea;
    color: #667eea;
    background: #667eea10;
  }

  .msg-row {
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  .msg-row.user {
    justify-content: flex-end;
  }

  .msg-avatar {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 12px;
    flex-shrink: 0;
  }

  .msg-bubble {
    max-width: 78%;
    padding: 14px 18px;
    border-radius: 14px;
    font-size: 14px;
    line-height: 1.7;
    word-break: break-word;
  }

  .user-bubble {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: #fff;
    border-bottom-right-radius: 4px;
  }

  .ai-bubble {
    background: #f9fafb;
    border: 1px solid #eef0f5;
    color: #1f2937;
    border-bottom-left-radius: 4px;
    width: 100%;
    max-width: 100%;
  }

  .sources {
    margin-bottom: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .sources-label {
    font-size: 12px;
    color: #9ca3af;
    font-weight: 600;
  }

  .source-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 260px;
    padding: 4px 10px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    font-size: 12px;
    color: #667eea;
    text-decoration: none;
    transition: all 0.2s;
  }

  .source-chip:hover {
    border-color: #667eea;
    background: #667eea10;
  }

  .source-title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status-line,
  .error-line {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #6b7280;
  }

  .error-line {
    color: #ef4444;
  }

  .msg-tools {
    margin-top: 10px;
    border-top: 1px dashed #e5e7eb;
    padding-top: 8px;
  }

  .ai-input-area {
    padding: 16px 24px 20px;
    border-top: 1px solid #eef0f5;
    background: #fff;
  }

  .input-actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;
  }

  .md-body :deep(.md-h) {
    margin: 18px 0 10px;
    color: #111827;
    line-height: 1.35;
  }

  .md-body :deep(.md-h1) {
    font-size: 20px;
  }

  .md-body :deep(.md-h2) {
    font-size: 17px;
    border-left: 3px solid #667eea;
    padding-left: 10px;
  }

  .md-body :deep(.md-h3) {
    font-size: 15px;
  }

  .md-body :deep(.md-p) {
    margin: 10px 0;
    color: #374151;
  }

  .md-body :deep(.md-ul),
  .md-body :deep(.md-ol) {
    margin: 10px 0;
    padding-left: 24px;
    color: #374151;
  }

  .md-body :deep(.md-ul li),
  .md-body :deep(.md-ol li) {
    margin: 6px 0;
  }

  .md-body :deep(.md-quote) {
    margin: 12px 0;
    padding: 10px 14px;
    background: #f3f4f6;
    border-left: 3px solid #d1d5db;
    color: #6b7280;
    border-radius: 0 8px 8px 0;
  }

  .md-body :deep(.md-pre) {
    margin: 12px 0;
    background: #1e293b;
    border-radius: 10px;
    overflow-x: auto;
    position: relative;
  }

  .md-body :deep(.md-pre::before) {
    content: attr(data-lang);
    position: absolute;
    top: 6px;
    right: 12px;
    font-size: 11px;
    color: #64748b;
    text-transform: uppercase;
  }

  .md-body :deep(.md-code) {
    display: block;
    padding: 22px 16px 14px;
    color: #e2e8f0;
    font-family: 'SF Mono', Consolas, Monaco, monospace;
    font-size: 13px;
    line-height: 1.6;
    white-space: pre;
  }

  .md-body :deep(.md-inline-code) {
    background: #eef2ff;
    color: #4f46e5;
    padding: 2px 6px;
    border-radius: 5px;
    font-size: 12.5px;
    font-family: 'SF Mono', Consolas, Monaco, monospace;
  }

  .md-body :deep(a) {
    color: #667eea;
    text-decoration: none;
  }

  .md-body :deep(a:hover) {
    text-decoration: underline;
  }

  .md-body :deep(.md-hr) {
    border: none;
    border-top: 1px solid #e5e7eb;
    margin: 16px 0;
  }

  .md-body :deep(strong) {
    color: #111827;
  }
</style>
