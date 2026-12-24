const getAiConfig = () => {
  const rt = useRuntimeConfig();
  return {
    openaiApiKey: rt.ai?.openaiApiKey || '',
    openaiBaseUrl: (rt.ai?.openaiBaseUrl || 'https://api.openai.com/v1').replace(/\/+$/, ''),
    openaiModel: rt.ai?.openaiModel || 'gpt-4o-mini',
    tavilyApiKey: rt.ai?.tavilyApiKey || '',
  };
};

export async function webSearch(query, { maxResults = 5 } = {}) {
  const { tavilyApiKey } = getAiConfig();
  if (!tavilyApiKey) return [];

  const res = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: tavilyApiKey,
      query,
      search_depth: 'advanced',
      max_results: maxResults,
      include_answer: false,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`联网搜索服务返回 ${res.status}${text ? `: ${text.slice(0, 120)}` : ''}`);
  }

  const data = await res.json();
  return (data.results || []).map(r => ({
    title: r.title || '',
    url: r.url || '',
    content: r.content || '',
  }));
}

export async function* streamChatCompletion(messages, { signal } = {}) {
  const { openaiApiKey, openaiBaseUrl, openaiModel } = getAiConfig();
  if (!openaiApiKey) {
    throw new Error('未配置 OPENAI_API_KEY，请在 .env 中填写后重试');
  }

  let res;
  try {
    res = await fetch(`${openaiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: openaiModel,
        messages,
        stream: true,
        temperature: 0.3,
      }),
      signal,
    });
  } catch (e) {
    throw new Error(`无法连接 AI 服务（${e.message}），请检查 .env 中的 OPENAI_BASE_URL 是否正确、本机网络是否可达该地址`);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`AI 服务返回 ${res.status}${text ? `: ${text.slice(0, 160)}` : ''}`);
  }
  if (!res.body) {
    throw new Error('AI 服务未返回流式响应');
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const json = JSON.parse(payload);
        const delta = json.choices?.[0]?.delta?.content;
        if (delta) yield delta;
      } catch {
        // ignore malformed chunks
      }
    }
  }
}

export function buildMessages(question, sources = []) {
  const system = [
    '你是 CISO Knowledge 平台的 AI 技术顾问，擅长网络安全与工程实践。',
    '请结合提供的网络资料，用中文简洁、专业地回答用户问题，并给出可落地的解决方案。',
    '要求：',
    '1. 优先依据资料作答；资料不足时可基于通用知识补充，但需明确说明「以下为通用经验，未联网验证」。',
    '2. 输出使用 Markdown，结构包含：## 问题分析、## 解决方案（分步骤，可含命令/代码）、## 参考来源（仅列出资料中真实存在的链接）。',
    '3. 不要编造资料中没有的来源链接或事实。',
  ].join('\n');

  const context = sources.length
    ? `以下是从互联网检索到的相关资料：\n${sources.map((s, i) => `[${i + 1}] ${s.title}\n链接: ${s.url}\n摘要: ${s.content}`).join('\n\n')}`
    : '未检索到可用的网络资料，请基于你的通用知识回答，并在开头说明无法联网验证。';

  return [
    { role: 'system', content: system },
    { role: 'user', content: `${context}\n\n用户问题：${question}` },
  ];
}
