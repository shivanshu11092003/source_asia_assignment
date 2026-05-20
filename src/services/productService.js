"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = void 0;
const uuid_1 = require("uuid");
class ProductService {
    products = new Map();
    skus = new Set();
    orderedProductIds = [];
    /**
     * Create a new product.
     * Throws Error if SKU already exists.
     */
    createProduct(name, sku, imageUrls = [], videoUrls = []) {
        if (this.skus.has(sku)) {
            throw new Error('DUPLICATE_SKU');
        }
        const id = (0, uuid_1.v4)();
        const product = {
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
    listProducts(limit, offset) {
        const ids = this.orderedProductIds.slice(offset, offset + limit);
        return ids.map(id => {
            const product = this.products.get(id);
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
    getProductById(id) {
        return this.products.get(id);
    }
    /**
     * Append media URLs to an existing product.
     */
    appendMedia(id, imageUrls = [], videoUrls = []) {
        const product = this.products.get(id);
        if (!product) {
            throw new Error('NOT_FOUND');
        }
        product.image_urls.push(...imageUrls);
        product.video_urls.push(...videoUrls);
        return product;
    }
}
exports.productService = new ProductService();
//# sourceMappingURL=productService.js.map