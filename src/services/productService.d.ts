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
declare class ProductService {
    private products;
    private skus;
    private orderedProductIds;
    /**
     * Create a new product.
     * Throws Error if SKU already exists.
     */
    createProduct(name: string, sku: string, imageUrls?: string[], videoUrls?: string[]): Product;
    /**
     * Get products with pagination and optimized response format.
     */
    listProducts(limit: number, offset: number): ProductListResponse[];
    /**
     * Get full product by ID.
     */
    getProductById(id: string): Product | undefined;
    /**
     * Append media URLs to an existing product.
     */
    appendMedia(id: string, imageUrls?: string[], videoUrls?: string[]): Product;
}
export declare const productService: ProductService;
export {};
//# sourceMappingURL=productService.d.ts.map