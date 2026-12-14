// Product prices arrive in dollars. Convert each unit price before arithmetic.
export const priceInCents = price => Math.round(price * 100);
export const formatPrice = cents => `$${(cents / 100).toFixed(2)}`;

// Products are keyed by ID; adding an existing product increases its quantity.
export function addProduct(items, product) {
  const existing = items.find(item => item.id === product.id);
  return existing
    ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
    : [...items, { ...product, quantity: 1 }];
}

// Quantities must be positive whole numbers. Removal is a separate action.
export function updateQuantity(items, id, quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < 1) return items;
  return items.map(item => item.id === id ? { ...item, quantity } : item);
}

export const removeProduct = (items, id) => items.filter(item => item.id !== id);
// The badge counts units; the subtotal is in cents and excludes tax and shipping.
export function cartTotals(items) {
  return items.reduce((totals, item) => ({
    itemCount: totals.itemCount + item.quantity,
    subtotal: totals.subtotal + priceInCents(item.price) * item.quantity,
  }), { itemCount: 0, subtotal: 0 });
}
