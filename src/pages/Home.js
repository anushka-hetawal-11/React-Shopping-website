import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductList from '../components/ProductList';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        if (mounted) {
          setProducts(res.data || []);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Error fetching products', err);
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // Get unique categories dynamically
  const categories = ['all', ...new Set(products.map(p => p.category))];

  // Filter by category + search
  const displayProducts = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || p.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div style={{ padding: 20 }}>
      {/* Search and Filter Controls */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: 16, flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          style={{ padding: 8, width: 250 }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: 8 }}
        >
          {categories.map((c, index) => (
            <option key={index} value={c}>
              {c === 'all' ? 'All Categories' : c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Product List */}
      {loading ? (
        <p>Loading products...</p>
      ) : displayProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ProductList products={displayProducts} />
      )}
    </div>
  );
}
