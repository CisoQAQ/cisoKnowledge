export function useAiChat() {
  const ask = async ({ question, search = true, onDelta, onSources, onStatus, onError, onDone, signal } = {}) => {
    const res = await fetch('/api/ai/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, search }),
      signal,
    });

    if (!res.ok || !res.body) {
      throw new Error(`请求失败（HTTP ${res.status}）`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let answer = '';
    let sources = [];

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split('\n\n');
      buffer = events.pop() || '';

      for (const evt of events) {
        const line = evt.split('\n').find(l => l.startsWith('data:'));
        if (!line) continue;
        let data;
        try {
          data = JSON.parse(line.slice(5).trim());
        } catch {
          continue;
        }
        switch (data.type) {
          case 'status':
            onStatus?.(data.message);
            break;
          case 'sources':
            sources = data.sources || [];
            onSources?.(sources);
            break;
          case 'delta':
            answer += data.content || '';
            onDelta?.(data.content || '');
            break;
          case 'done':
            onDone?.({ answer, sources });
            break;
          case 'error':
            onError?.(data.message || '生成失败');
            break;
        }
      }
    }
  };

  return { ask };
}
