// Search is case-insensitive and matches the product name or description.
export function filterProducts(products, query) {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return products;
    return products.filter(product => `${product.name} ${product.description || ''}`.toLocaleLowerCase().includes(term));
}
