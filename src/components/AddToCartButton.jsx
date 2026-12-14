import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useCart } from './CartContext';

export default function AddToCartButton({ product }) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);
    const timer = useRef(null);

    // Each button owns its feedback timer, including when it is clicked again.
    useEffect(() => () => clearTimeout(timer.current), []);

    function handleAdd() {
        addItem(product);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 2000);
    }

    return (
        <button className={`add-to-cart${added ? ' is-added' : ''}`} onClick={handleAdd} aria-label={added ? `${product.name} added to cart` : `Add ${product.name} to cart`} aria-live="polite">
            {added ? 'Added to cart' : 'Add to cart'} <span aria-hidden="true">{added ? '✓' : '+'}</span>
        </button>
    );
}

AddToCartButton.propTypes = { product: PropTypes.object.isRequired };
