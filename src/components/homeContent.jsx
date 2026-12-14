import electronics from '../assets/electronics3.jpg';
import jewelry from '../assets/jewelry.jpg';
import men from '../assets/men.jpg';
import women from '../assets/women.jpg';
import { Link } from 'react-router-dom';

const categories = [
    { label: 'Electronics', image: electronics, state: 'Electronics', number: '01' },
    { label: 'Jewelry', image: jewelry, state: 'Jewelry', number: '02' },
    { label: "Men’s clothing", image: men, state: "Men's", number: '03' },
    { label: "Women’s clothing", image: women, state: "Women's", number: '04' },
];

export default function HomeContent() {
    return <main className="home-content-container">
        <section className="home-hero"><div className="hero-copy"><p className="eyebrow">WELCOME TO AMANSHOP</p><h1>Good finds for <em>everyday living.</em></h1><p>Discover something you love, from the little details to the everyday essentials.</p><Link className="hero-button" to="/products">Explore the collection <span aria-hidden="true">↗</span></Link><div className="hero-note"><span>CURATED FOR YOU</span><span> / </span><span>MADE TO DISCOVER</span></div></div><div className="hero-image"><img src={women} alt="A selection of clothing" /><div className="hero-image-label">A LITTLE SOMETHING<br /><strong>FOR EVERY DAY.</strong></div></div></section>
        <section className="category-section"><div className="section-heading"><div><p className="eyebrow">FIND YOUR FAVOURITES</p><h2>Shop by category<span>.</span></h2></div><Link to="/products">View all products ↗</Link></div><div className="category-grid">{categories.map(category => <Link className="category-card" to="/products" state={category.state} key={category.state}><div className="category-image"><img src={category.image} alt="" /><span>{category.number}</span></div><div className="category-label"><h3>{category.label}</h3><span aria-hidden="true">↗</span></div></Link>)}</div></section>
        <section className="home-banner"><p className="eyebrow">A LITTLE LESS SEARCHING</p><h2>More of what you love.</h2><p>Find your next favourite in our collection.</p><Link to="/products">Shop all products ↗</Link></section>
    </main>;
}
