import { productService } from '../../../../services/productService';
import { validateUrls } from '../../../../utils/validation';

export async function POST(req: Request) {
  // Extract ID from URL path: /products/:id/media
  const url = new URL(req.url);
  const pathParts = url.pathname.split('/');
  const id = pathParts[pathParts.length - 2]; // ID is before /media

  try {
    const body = await req.json();
    const { image_urls, video_urls } = body;

    if (!image_urls && !video_urls) {
      return Response.json({ error: 'At least one of image_urls or video_urls is required in the body' }, { status: 400 });
    }

    let validImageUrls: string[] = [];
    let validVideoUrls: string[] = [];

    try {
      validImageUrls = validateUrls(image_urls);
      validVideoUrls = validateUrls(video_urls);
    } catch (error: any) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    if (validImageUrls.length === 0 && validVideoUrls.length === 0) {
      return Response.json({ error: 'At least one of image_urls or video_urls must contain a valid URL' }, { status: 400 });
    }

    try {
      const updatedProduct = productService.appendMedia(id, validImageUrls, validVideoUrls);
      return Response.json(updatedProduct, { status: 200 });
    } catch (error: any) {
      if (error.message === 'NOT_FOUND') {
        return Response.json({ error: 'Product not found' }, { status: 404 });
      }
      return Response.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  } catch (err) {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
