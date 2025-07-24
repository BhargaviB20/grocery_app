import { FaShoppingCart } from 'react-icons/fa';
import { useParams } from 'react-router-dom';
import PRODUCT_CATALOG from '../data/catalog';
import { useState } from 'react';

export default function CategoryPage({ cart, setCart, stock, setStock }) {
  const { category } = useParams();
  const [search, setSearch] = useState('');
  const [outOfStockMsg, setOutOfStockMsg] = useState('');
  const filteredProducts = PRODUCT_CATALOG.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase() &&
      product.name.toLowerCase().includes(search.toLowerCase())
  );
  const addToCart = (productId) => {
    if (cart[productId] >= stock[productId]) {
      setOutOfStockMsg('Out of stock!');
      setTimeout(() => setOutOfStockMsg(''), 2000);
      return;
    }
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };
  return (
    <div style={{ background: '#eaffea', minHeight: '100vh', maxWidth: 1100, width: '100%', margin: '0 auto', padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder={`Search in ${category}...`}
          style={{
            padding: '0.5rem 1.1rem',
            borderRadius: '24px',
            border: '1.5px solid #b3bcf5',
            width: '240px',
            outline: 'none',
            fontSize: '1rem',
            color: '#3730a3',
            boxShadow: '0 2px 8px #6366f122',
            transition: 'border 0.2s, box-shadow 0.2s',
          }}
          value={search}
          onChange={e => setSearch(e.target.value)}
          onFocus={e => e.target.style.border = '1.5px solid #6366f1'}
          onBlur={e => e.target.style.border = '1.5px solid #b3bcf5'}
        />
      </div>
      <h3 style={{ margin: '1.5rem 0 1rem 0', fontWeight: 600, fontSize: '1.3rem', color: '#3730a3', letterSpacing: '1px', textTransform: 'capitalize' }}>{category} Products</h3>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '2rem',
        margin: '1.5rem 0',
        width: '100%',
      }}>
        {filteredProducts.map((product) => (
          typeof stock[product.id] === 'undefined' ? (
            <div key={product.id} style={{ textAlign: 'center', color: '#64748b', padding: '2rem' }}>Loading stock...</div>
          ) : (
            <div key={product.id} style={{
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 2px 12px #6366f122',
              padding: '1.2rem 1rem 1rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              border: '1.5px solid #e0e7ff',
              minHeight: '260px',
            }}>
              <img src={product.image} alt={product.name} style={{
                width: '90px', height: '90px', objectFit: 'cover', borderRadius: '8px', marginBottom: '0.7rem', boxShadow: '0 1px 6px #6366f133'
              }} />
              <span style={{ fontWeight: 600, fontSize: '1.1rem', color: '#3730a3', marginBottom: '0.3rem', textAlign: 'center' }}>{product.name}</span>
              <span style={{ color: '#6366f1', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.2rem' }}>₹{product.price}</span>
              <span style={{ color: '#64748b', fontSize: '0.95rem', marginBottom: '0.5rem' }}>In Stock: {stock[product.id] - (cart[product.id] || 0)}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                  onClick={() => setCart(prev => {
                    const qty = (prev[product.id] || 0) - 1;
                    if (qty <= 0) {
                      const { [product.id]: _, ...rest } = prev;
                      return rest;
                    }
                    return { ...prev, [product.id]: qty };
                  })}
                  disabled={!cart[product.id]}
                  style={{ padding: '0.3rem 0.8rem', borderRadius: '6px', background: '#f87171', color: '#fff', border: 'none', fontWeight: 600, cursor: cart[product.id] ? 'pointer' : 'not-allowed', fontSize: '1.2rem' }}
                >−</button>
                <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 600, color: '#2563eb' }}>{cart[product.id] || 0}</span>
                <button
                  onClick={() => setCart(prev => ({
                    ...prev,
                    [product.id]: (prev[product.id] || 0) + 1
                  }))}
                  disabled={cart[product.id] >= stock[product.id]}
                  style={{ padding: '0.3rem 0.8rem', borderRadius: '6px', background: '#34d399', color: '#fff', border: 'none', fontWeight: 600, cursor: (cart[product.id] < stock[product.id]) ? 'pointer' : 'not-allowed', fontSize: '1.2rem' }}
                >+</button>
              </div>
            </div>
          )
        ))}
      </div>
      {outOfStockMsg && <div style={{ color: '#ef4444', fontWeight: 600, margin: '1rem 0', textAlign: 'center' }}>{outOfStockMsg}</div>}
    </div>
  );
} 