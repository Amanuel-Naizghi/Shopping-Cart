import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addProduct, updateQuantity, removeProduct, cartTotals, formatPrice } from './cartUtils.js';

test('adding, changing and removing items keeps quantities and totals consistent', () => {
  const a = { id: 1, name: 'A', price: 0.1 };
  const b = { id: 2, name: 'B', price: 0.2 };
  let items = addProduct(addProduct(addProduct([], a), a), b);
  assert.deepEqual(cartTotals(items), { itemCount: 3, subtotal: 40 });
  items = updateQuantity(items, 1, 3);
  assert.deepEqual(cartTotals(items), { itemCount: 4, subtotal: 50 });
  assert.equal(formatPrice(cartTotals(items).subtotal), '$0.50');
  assert.deepEqual(updateQuantity(items, 1, 0), items);
  items = removeProduct(items, 1);
  assert.deepEqual(cartTotals(items), { itemCount: 1, subtotal: 20 });
});
