import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterProducts } from './search.js';

test('search matches names and descriptions regardless of case or surrounding whitespace', () => {
    const products = [{ name: 'Cotton Shirt', description: 'Soft fabric' }, { name: 'Ring', description: 'Silver jewelry' }];
    assert.deepEqual(filterProducts(products, ' SHIRT '), [products[0]]);
    assert.deepEqual(filterProducts(products, 'silver'), [products[1]]);
    assert.deepEqual(filterProducts(products, 'unknown'), []);
    assert.deepEqual(filterProducts(products, ' '), products);
});
