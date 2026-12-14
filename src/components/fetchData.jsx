import { useEffect, useState } from 'react';

const categories = {
    Electronics: 'electronics',
    Jewelry: 'jewelery',
    "Women's": "women's clothing",
    "Men's": "men's clothing",
};

// Refetch on category changes and ignore requests superseded by navigation.
export default function FetchData(name) {
    const [state, setState] = useState({ products: null, error: null });
    const category = categories[name];
    useEffect(() => {
        const controller = new AbortController();
        const url = category ? `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}` : 'https://fakestoreapi.com/products';
        setState({ products: null, error: null });
        fetch(url, { signal: controller.signal })
            .then(response => { if (!response.ok) throw new Error('Unable to load products'); return response.json(); })
            .then(data => setState({ products: data.map(item => ({ id: item.id, name: item.title, image: item.image, price: item.price, rating: item.rating, description: item.description })), error: null }))
            .catch(error => { if (error.name !== 'AbortError') setState({ products: null, error }); });
        return () => controller.abort();
    }, [category]);
    return state;
}
