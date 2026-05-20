import { productService } from '../../services/productService';
import { validateUrls } from '../../utils/validation';

export async function GET(req: Request) {
  const url = new URL(req.url);
  let limit = parseInt(url.searchParams.get('limit') || '20', 10);
  let offset = parseInt(url.searchParams.get('offset') || '0', 10);

  if (isNaN(limit) || limit <= 0) limit = 20;
  if (limit > 100) limit = 100;
  if (isNaN(offset) || offset < 0) offset = 0;

  const products = productService.listProducts(limit, offset);
  
  return Response.json({
    data: products,
    meta: {
      limit,
      offset,
      count: products.length
    }
  }, { status: 200 });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, sku, image_urls, video_urls } = body;

    if (!name || typeof name !== 'string' || name.trim() === '') {
      return Response.json({ error: 'name is required and must be a non-empty string' }, { status: 400 });
    }

    if (!sku || typeof sku !== 'string' || sku.trim() === '') {
      return Response.json({ error: 'sku is required and must be a non-empty string' }, { status: 400 });
    }

    let validImageUrls: string[] = [];
    let validVideoUrls: string[] = [];

    try {
      validImageUrls = validateUrls(image_urls);
      validVideoUrls = validateUrls(video_urls);
    } catch (error: any) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    try {
      const product = productService.createProduct(name, sku, validImageUrls, validVideoUrls);
      return Response.json(product, { status: 201 });
    } catch (error: any) {
      if (error.message === 'DUPLICATE_SKU') {
        return Response.json({ error: 'SKU already exists' }, { status: 409 });
      }
      return Response.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  } catch (err) {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
