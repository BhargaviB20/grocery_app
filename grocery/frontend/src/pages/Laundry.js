import { useState, useEffect } from 'react';
import PRODUCT_CATALOG from '../data/catalog';
import { FaShoppingCart } from 'react-icons/fa';

export default function Laundry({ cart, setCart, stock, setStock }) {
  const [showCart, setShowCart] = useState(false);
  const [outOfStockMsg, setOutOfStockMsg] = useState('');

  // Initialize stock if not already set
  useEffect(() => {
    if (!stock || Object.keys(stock).length === 0) {
      const initialStock = {};
      PRODUCT_CATALOG.forEach(product => {
        initialStock[product.id] = Math.floor(Math.random() * 16) + 5; // 5-20
      });
      setStock(initialStock);
    }
  }, [stock, setStock]);

  // Filter products by Laundry category
  const laundryProducts = PRODUCT_CATALOG.filter(product => product.category === 'Laundry');

  // Calculate total quantity in cart (for Laundry items only)
  const totalQuantity = laundryProducts.reduce((sum, product) => sum + (cart[product.id] || 0), 0);

  // Add to cart handler
  const addToCart = (productId) => {
    if (cart[productId] >= stock[productId]) {
      setOutOfStockMsg('Out of stock!');
      setTimeout(() => setOutOfStockMsg(''), 2000);
      return;
    }
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  // Cart modal logic (Laundry items only)
  const cartItems = laundryProducts
    .filter(product => cart[product.id])
    .map(product => ({ ...product, quantity: cart[product.id] }));
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      {/* Header */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 2rem', background: '#6366f1', color: '#fff',
        boxShadow: '0 2px 8px #6366f133', position: 'sticky', top: 0, zIndex: 10
      }}>
        <div style={{ fontWeight: 700, fontSize: '1.5rem', letterSpacing: '1px' }}>LAUNDRY PRODUCTS</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', position: 'relative' }}>
          <div style={{ position: 'relative' }}>
            <FaShoppingCart size={24} />
            {totalQuantity > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-10px',
                background: 'red',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 7px',
                fontSize: '0.85rem',
                fontWeight: 700,
                minWidth: '22px',
                textAlign: 'center',
                boxShadow: '0 1px 4px #0002'
              }}>{totalQuantity}</span>
            )}
          </div>
          <span style={{ fontWeight: 500 }}>Cart</span>
          <button
            style={{ marginLeft: '0.7rem', padding: '0.4rem 1.1rem', borderRadius: '6px', background: '#34d399', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}
            onClick={() => setShowCart(true)}
          >View Cart</button>
        </div>
      </header>
      {/* Main Content */}
      <div className="grocery-bg" style={{ backgroundImage: "url('/Simply-Recipes-Grocery-Store-Tips-LEAD-OPTION-02-24855a8ff1d643f39dd108c184d7bea5.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', minHeight: '100vh' }}>
        <div style={{ maxWidth: 1100, width: '100%', margin: '0 auto', padding: '2rem 1rem' }}>
          <h3 style={{ margin: '1.5rem 0 1rem 0', fontWeight: 600, fontSize: '1.3rem', color: '#3730a3', letterSpacing: '1px' }}>LAUNDRY PRODUCTS</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '2rem',
            margin: '1.5rem 0',
            width: '100%',
          }}>
            {laundryProducts.map(product => (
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
                <button onClick={() => addToCart(product.id)} style={{ padding: '0.4rem 1.1rem', borderRadius: '6px', background: '#34d399', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer', marginTop: '1rem' }}>Add to Cart</button>
                {cart[product.id] && <span style={{ marginTop: '0.5rem', color: '#2563eb', fontWeight: 500 }}>In Cart: {cart[product.id]}</span>}
              </div>
            ))}
          </div>
          {outOfStockMsg && <div style={{ color: '#ef4444', fontWeight: 600, margin: '1rem 0', textAlign: 'center' }}>{outOfStockMsg}</div>}
        </div>
      </div>
      {/* Cart Modal */}
      {showCart && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.25)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ background: '#fff', borderRadius: '12px', padding: '2rem 2.5rem', minWidth: 340, maxWidth: 420, boxShadow: '0 4px 24px #6366f122', position: 'relative' }}>
            <button onClick={() => setShowCart(false)} style={{ position: 'absolute', top: 12, right: 18, background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6366f1' }}>&times;</button>
            <h2 style={{ color: '#3730a3', fontWeight: 700, marginBottom: '1.2rem', textAlign: 'center' }}>Your Cart</h2>
            {cartItems.length === 0 ? (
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
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
} 