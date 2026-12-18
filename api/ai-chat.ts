import { answerAiChatWithBestEngine, type AiChatRequestBody } from '../src/utils/serverAiEngine';

interface VercelLikeRequest {
  method?: string;
  body?: unknown;
}

interface VercelLikeResponse {
  status: (code: number) => VercelLikeResponse;
  json: (payload: unknown) => void;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = (req.body || {}) as AiChatRequestBody;
    if (!body.session || !body.userMessage?.trim()) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi để trao đổi.' });
      return;
    }

    const reply = await answerAiChatWithBestEngine(body);
    res.status(200).json({ reply });
  } catch (err) {
    console.error('Error in /api/ai-chat:', err);
    res.status(500).json({
      error: 'Không thể xử lý câu hỏi lúc này. Vui lòng thử lại.',
    });
  }
}
