import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import Grocery from './pages/Grocery';
import CategoryPage from './pages/CategoryPage';
import CartPage from './pages/CartPage';
import Laundry from './pages/Laundry'; // Import Laundry page
import { useEffect, useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import PRODUCT_CATALOG from './data/catalog';

const CATEGORIES = [
  'Electronics',
  'Fruits',
  'Snacks',
  'Vegetables',
  'Skincare',
  'Dairy',
  'Laundry', // Added Laundry
];

function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const showNav = location.pathname !== '/';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  if (!showNav) return null;
  return (
    <nav style={{
      width: '100vw',
      background: '#6366f1',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 2rem',
      boxShadow: '0 2px 8px #6366f133',
      position: 'sticky',
      top: 0,
      zIndex: 10,
      margin: 0
    }}>
      <div className="navbar-logo" onClick={() => navigate('/grocery')}>Grocery App</div>
      <div className="navbar-links">
        <button className="navbar-link" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  if (location.pathname === '/') return null;
  return (
    <aside style={{
      width: 180,
      background: '#f1f5f9',
      padding: '2rem 1rem',
      minHeight: '100vh',
      boxShadow: '2px 0 8px #6366f122',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.2rem',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#3730a3', marginBottom: '1.5rem' }}>Categories</div>
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          style={{
            background: location.pathname.includes(cat.toLowerCase()) ? '#6366f1' : '#fff',
            color: location.pathname.includes(cat.toLowerCase()) ? '#fff' : '#3730a3',
            border: 'none',
            borderRadius: '6px',
            padding: '0.7rem 1rem',
            fontWeight: 600,
            cursor: 'pointer',
            textAlign: 'left',
            marginBottom: '0.3rem',
            boxShadow: location.pathname.includes(cat.toLowerCase()) ? '0 2px 8px #6366f133' : 'none',
          }}
          onClick={() => navigate(`/category/${cat.toLowerCase()}`)}
        >
          {cat}
        </button>
      ))}
    </aside>
  );
}

function AppLayout() {
  const username = localStorage.getItem('username');
  const cartKey = username ? `cart_${username}` : 'cart';
  const [cart, setCart] = useState(() => {
    // Load cart from localStorage if available
    const saved = localStorage.getItem(cartKey);
    return saved ? JSON.parse(saved) : {};
  });
  const [showCart, setShowCart] = useState(false);
  const [stock, setStock] = useState({});
  const location = useLocation();
  const showSidebar = location.pathname !== '/';
  const navigate = useNavigate();

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, cartKey]);

  // Initialize stock for all products on first render and when PRODUCT_CATALOG changes
  useEffect(() => {
    setStock(prevStock => {
      const updatedStock = { ...prevStock };
      let changed = false;
      PRODUCT_CATALOG.forEach(product => {
        if (typeof updatedStock[product.id] === 'undefined') {
          updatedStock[product.id] = Math.floor(Math.random() * 16) + 5; // 5-20
          changed = true;
        }
      });
      return changed ? updatedStock : prevStock;
    });
  }, [PRODUCT_CATALOG]);

  // Cart modal logic
  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCT_CATALOG.find(p => p.id === Number(id));
      return product ? { ...product, quantity: qty } : null;
    })
    .filter(Boolean);
  const totalQuantity = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <NavBar />
      <div style={{ display: 'flex', width: '100%' }}>
        {showSidebar && <Sidebar />}
        <div style={{ flex: 1 }}>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', position: 'relative', margin: '1rem 2rem 0 0', justifyContent: 'flex-end' }}>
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
            <button
              style={{ marginLeft: '0.7rem', padding: '0.4rem 1.1rem', borderRadius: '6px', background: '#6366f1', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}
              onClick={() => navigate('/cart')}
            >Go to Cart</button>
          </div>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/grocery" element={<Grocery cart={cart} setCart={setCart} stock={stock} setStock={setStock} />} />
            <Route path="/category/:category" element={<CategoryPage cart={cart} setCart={setCart} stock={stock} setStock={setStock} />} />
            <Route path="/laundry" element={<Laundry cart={cart} setCart={setCart} stock={stock} setStock={setStock} />} />
            <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
          </Routes>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

