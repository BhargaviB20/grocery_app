import { useState } from 'react';
import PRODUCT_CATALOG from '../data/catalog';

export default function CartPage({ cart, setCart }) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCT_CATALOG.find(p => p.id === Number(id));
      return product ? { ...product, quantity: qty } : null;
    })
    .filter(Boolean);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePurchase = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setCart({});
      setOrderPlaced(false);
    }, 2000);
  };

  return (
    <div style={{ maxWidth: 500, margin: '2.5rem auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 24px #6366f122', padding: '2.5rem 2rem' }}>
      <h2 style={{ color: '#3730a3', fontWeight: 700, marginBottom: '1.2rem', textAlign: 'center' }}>Your Cart</h2>
      {orderPlaced ? (
        <div style={{ color: '#34d399', fontWeight: 700, fontSize: '1.3rem', textAlign: 'center', margin: '2rem 0' }}>Order placed!</div>
      ) : cartItems.length === 0 ? (
        <div style={{ color: '#64748b', textAlign: 'center', margin: '2rem 0' }}>Your cart is empty.</div>
      ) : (
        <>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {cartItems.map(item => (
              <li key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 600 }}>{item.name}</span>
                <span style={{ color: '#6366f1', fontWeight: 700 }}>x{item.quantity}</span>
                <span style={{ color: '#2563eb', fontWeight: 600 }}>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <hr style={{ margin: '1.2rem 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem', color: '#34d399' }}>
            <span>Total:</span>
            <span>₹{totalAmount}</span>
          </div>
          <button
            style={{ marginTop: '2rem', width: '100%', padding: '0.8rem 0', borderRadius: '8px', background: '#6366f1', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', cursor: 'pointer' }}
            onClick={handlePurchase}
          >Purchase</button>
        </>
      )}
    </div>
  );
} 