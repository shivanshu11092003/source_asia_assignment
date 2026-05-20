import { productService } from '../../../services/productService';

export async function GET(req: Request) {
  // Extract ID from URL path: /products/:id
  const url = new URL(req.url);
  const pathParts = url.pathname.split('/');
  const id = pathParts[pathParts.length - 1]; // Assuming exact match route

  const product = productService.getProductById(id);
  if (!product) {
    return Response.json({ error: 'Product not found' }, { status: 404 });
  }
  
  return Response.json(product, { status: 200 });
}
