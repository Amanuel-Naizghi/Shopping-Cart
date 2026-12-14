import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import { formatPrice, priceInCents } from './cartUtils';

export function Cart() {
    const { items, setQuantity, removeItem, subtotal } = useCart();
    return (
        <main className="cart-page">
            <h1>Your Cart</h1>
            {items.length === 0 ? (
                <div className="cart-empty"><p>Your cart is empty.</p><Link to="/products">Continue shopping</Link></div>
            ) : (
                <div className="cart-layout">
                    <div className="cart-items-container">
                        {items.map(item => (
                            <article className="cart-item" key={item.id}>
                                <img className="cart-item-image" src={item.image} alt="" />
                                <div className="cart-item-info"><h2>{item.name}</h2><p>{formatPrice(priceInCents(item.price))} each</p>
                                    <button className="remove-item" onClick={() => removeItem(item.id)}>Remove</button>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="quantity-controls">
                                        <button aria-label={`Decrease quantity of ${item.name}`} disabled={item.quantity <= 1} onClick={() => setQuantity(item.id, item.quantity - 1)}>−</button>
                                        <span aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
                                        <button aria-label={`Increase quantity of ${item.name}`} onClick={() => setQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <strong>{formatPrice(priceInCents(item.price) * item.quantity)}</strong>
                                </div>
                            </article>
                        ))}
                    </div>
                    {/* The subtotal excludes shipping and taxes; checkout is not implemented. */}
                    <aside className="cart-cost"><h2>Order summary</h2><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Shipping and taxes are not included.</p><Link to="/products">Continue shopping</Link></aside>
                </div>
            )}
        </main>
    );
}
