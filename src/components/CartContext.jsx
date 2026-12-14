import { createContext, useContext, useEffect, useState } from 'react';
import { addProduct, updateQuantity, removeProduct, cartTotals } from './cartUtils';

import PropTypes from 'prop-types';

const CartContext = createContext(null);
const STORAGE_KEY = 'amanshop-cart';

// Restore only valid cart entries; malformed or unavailable storage starts an empty cart.
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(item => item && Number.isInteger(item.id) && Number.isFinite(item.price) && item.price >= 0 && Number.isSafeInteger(item.quantity) && item.quantity > 0) : [];
  } catch {
    return [];
  }
}

// Keep one cart for every route, including the header and product pages.
export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);
  // Persist each change so quantities survive navigation and page reloads.
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Storage may be unavailable. */ }
  }, [items]);
  // Functional updates use the latest cart when actions happen in quick succession.
  const addItem = product => setItems(current => addProduct(current, product));
  const setQuantity = (id, quantity) => setItems(current => updateQuantity(current, id, quantity));
  const removeItem = id => setItems(current => removeProduct(current, id));
  return <CartContext.Provider value={{ items, addItem, setQuantity, removeItem, ...cartTotals(items) }}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = { children: PropTypes.node.isRequired };

export function useCart() {
  return useContext(CartContext);
}
