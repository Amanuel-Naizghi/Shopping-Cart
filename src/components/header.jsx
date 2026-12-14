import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import cartIcon from '../assets/cart.png';

export default function Header() {
    const { itemCount } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('q') || '';
    const [search, setSearch] = useState(query);

    // Keep the input in sync when users navigate back or open a search URL.
    useEffect(() => { setSearch(query); }, [query]);
    function handleSearch(event) {
        event.preventDefault();
        const term = search.trim();
        navigate(term ? `/products?${new URLSearchParams({ q: term })}` : '/products');
    }

    return (
        <header className="header-container">
            <Link className="header-logo" to="/">AmanShop<span>.</span></Link>
            <form className="search-container" onSubmit={handleSearch} role="search">
                <label className="sr-only" htmlFor="site-search">Search products</label>
                <input id="site-search" className="search" type="search" placeholder="What are you looking for?" value={search} onChange={event => setSearch(event.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>
            <nav className="products-login-cart" aria-label="Main navigation">
                <Link to="/products">Shop</Link><Link to="/login">Sign in</Link>
                <Link className="cart-link" to="/cart" aria-label={`Cart, ${itemCount} items`}><img src={cartIcon} alt="" /> <span className="cart-counter">{itemCount}</span></Link>
            </nav>
        </header>
    );
}
