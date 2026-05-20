import { rateLimiterService } from '../../services/rateLimiterService';

export async function GET(req: Request) {
  const stats = rateLimiterService.getAllStats();
  return Response.json(stats, { status: 200 });
}
