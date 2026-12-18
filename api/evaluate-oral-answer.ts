import {
  evaluateOralAnswerWithBestEngine,
  type EvaluateOralRequestBody,
} from '../src/utils/serverAiEngine';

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
    const body = (req.body || {}) as EvaluateOralRequestBody;
    const studentAnswerText = (body.studentAnswerText || '').trim();
    if (!studentAnswerText) {
      res.status(400).json({
        error: 'Chưa nhận được câu trả lời. Bạn hãy gõ câu trả lời hoặc nói qua Micro của mình.',
      });
      return;
    }

    const result = await evaluateOralAnswerWithBestEngine({
      ...body,
      studentAnswerText,
    });
    res.status(200).json(result);
  } catch (err) {
    console.error('Error in /api/evaluate-oral-answer:', err);
    res.status(500).json({
      error: 'Không thể chấm câu trả lời lúc này. Vui lòng thử lại.',
    });
  }
}
