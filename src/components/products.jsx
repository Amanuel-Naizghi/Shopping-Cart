import FetchData from './fetchData';
import { Link, useLocation } from 'react-router-dom';
import AddToCartButton from './AddToCartButton';
import { formatPrice, priceInCents } from './cartUtils';
import { filterProducts } from './search';

export default function Products() {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q')?.trim() || '';
    // Search covers the complete catalogue, even when started from a category.
    const category = query ? null : location.state;
    const { products, error } = FetchData(category);
    const results = products ? filterProducts(products, query) : [];
    return (
        <main className="products-container"><div className="all-products">
            <div className="catalog-heading"><div><p className="eyebrow">THE AMANSHOP EDIT</p><h1>{query ? `Results for “${query}”` : category || 'All products'}</h1><p>{query ? 'Explore matches from across the store.' : 'Thoughtful finds for every day.'}</p></div>
                {products && <span className="result-count">{results.length} {results.length === 1 ? 'product' : 'products'}</span>}
            </div>
            {error ? <div className="catalog-message" role="alert"><h2>We couldn’t load products.</h2><p>Please check your connection and try again.</p><button onClick={() => window.location.reload()}>Try again</button></div>
                : !products ? <p className="catalog-message" role="status">Loading products…</p>
                : results.length === 0 ? <div className="catalog-message"><h2>No products found</h2><p>Try a different search term or browse the full collection.</p><Link to="/products">Browse all products</Link></div>
                : <div className="products-list-container">{results.map(product => (
                    <article className="products-list" key={product.id}>
                        <Link to="/details" state={product.id} className="product-link"><div className="product-image"><img src={product.image} alt={product.name} /></div>
                            <div className="product-details"><p className="rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></p><h2>{product.name}</h2><p className="item-price">{formatPrice(priceInCents(product.price))}</p></div></Link>
                        <AddToCartButton product={product} />
                    </article>
                ))}</div>}
        </div></main>
    );
}
