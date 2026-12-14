import { Link } from 'react-router-dom';

export default function Footer() {
    return <footer className="site-footer"><div className="footer-content">
        <div><h2>AmanShop</h2><p>A place to relax and pick your choice.</p></div>
        <div><h3>Explore</h3><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/cart">Your cart</Link></div>
        <div><h3>Contact</h3><p>support@AmanShop.com</p></div>
    </div><p className="footer-bottom">© {new Date().getFullYear()} AmanShop. All rights reserved.</p></footer>;
}
