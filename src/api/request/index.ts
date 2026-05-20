import { rateLimiterService } from '../../services/rateLimiterService';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { user_id, payload } = body;

    if (!user_id || typeof user_id !== 'string' || user_id.trim() === '') {
      return Response.json({ error: 'user_id is required and must be a non-empty string' }, { status: 400 });
    }

    if (payload === undefined) {
      return Response.json({ error: 'payload is required' }, { status: 400 });
    }

    const isAccepted = rateLimiterService.processRequest(user_id);

    if (!isAccepted) {
      return Response.json({ error: 'Too Many Requests - Rate limit exceeded' }, { status: 429 });
    }

    return Response.json({ message: 'Request accepted' }, { status: 201 });
  } catch (err) {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
