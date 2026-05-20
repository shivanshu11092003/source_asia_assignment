
export interface Product {
  id: string;
  name: string;
  sku: string;
  image_urls: string[];
  video_urls: string[];
  created_at: string;
}

export interface ProductListResponse {
  id: string;
  name: string;
  sku: string;
  image_count: number;
  video_count: number;
  thumbnail_url?: string;
  created_at: string;
}

class ProductService {
  private products: Map<string, Product> = new Map();
  private skus: Set<string> = new Set();
  private orderedProductIds: string[] = [];

  /**
   * Create a new product.
   * Throws Error if SKU already exists.
   */
  public createProduct(name: string, sku: string, imageUrls: string[] = [], videoUrls: string[] = []): Product {
    if (this.skus.has(sku)) {
      throw new Error('DUPLICATE_SKU');
    }

    const id = crypto.randomUUID();
    const product: Product = {
      id,
      name,
      sku,
      image_urls: imageUrls,
      video_urls: videoUrls,
      created_at: new Date().toISOString()
    };

    this.products.set(id, product);
    this.skus.add(sku);
    this.orderedProductIds.push(id); // Maintains insertion order for pagination

    return product;
  }

  /**
   * Get products with pagination and optimized response format.
   */
  public listProducts(limit: number, offset: number): ProductListResponse[] {
    const ids = this.orderedProductIds.slice(offset, offset + limit);
    return ids.map(id => {
      const product = this.products.get(id)!;
      return {
        id: product.id,
        name: product.name,
        sku: product.sku,
        image_count: product.image_urls.length,
        video_count: product.video_urls.length,
        thumbnail_url: product.image_urls.length > 0 ? product.image_urls[0] : undefined,
        created_at: product.created_at
      };
    });
  }

  /**
   * Get full product by ID.
   */
  public getProductById(id: string): Product | undefined {
    return this.products.get(id);
  }

  /**
   * Append media URLs to an existing product.
   */
  public appendMedia(id: string, imageUrls: string[] = [], videoUrls: string[] = []): Product {
    const product = this.products.get(id);
    if (!product) {
      throw new Error('NOT_FOUND');
    }

    product.image_urls.push(...imageUrls);
    product.video_urls.push(...videoUrls);

    return product;
  }
}

export const productService = new ProductService();
