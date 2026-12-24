import { webSearch, streamChatCompletion, buildMessages } from '../../services/ai';

export default defineEventHandler(async event => {
  setHeader(event, 'Content-Type', 'text/event-stream; charset=utf-8');
  setHeader(event, 'Cache-Control', 'no-cache');
  setHeader(event, 'Connection', 'keep-alive');
  setHeader(event, 'X-Accel-Buffering', 'no');

  const body = await readBody(event).catch(() => ({}));
  const question = (body?.question || '').toString().trim();
  const enableSearch = body?.search !== false;

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      const send = (type, data = {}) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type, ...data })}\n\n`));
      };

      try {
        if (!question) {
          send('error', { message: '请输入问题' });
          controller.close();
          return;
        }

        let sources = [];

        if (enableSearch) {
          send('status', { message: '正在检索网络资料…' });
          try {
            sources = await webSearch(question, { maxResults: 5 });
            if (sources.length) {
              send('sources', { sources });
            } else {
              send('status', { message: '未检索到相关网络资料，将基于模型知识回答' });
            }
          } catch (e) {
            send('status', { message: `网络检索失败：${e.message}，将基于模型知识回答` });
          }
        }

        send('status', { message: sources.length ? '正在生成答案…' : '正在生成答案…' });

        const messages = buildMessages(question, sources);
        let answer = '';

        for await (const delta of streamChatCompletion(messages, { signal: event.node.req.signal })) {
          answer += delta;
          send('delta', { content: delta });
        }

        send('done', { answer, sources });
        controller.close();
      } catch (e) {
        send('error', { message: e?.message || '生成失败，请稍后重试' });
        controller.close();
      }
    },
  });

  return sendStream(event, stream);
});
