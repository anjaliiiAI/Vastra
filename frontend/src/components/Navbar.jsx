import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems }   = useCart();
  const navigate         = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>VASTRA</Link>
      <div style={styles.links}>
        <Link to="/products" style={styles.link}>Shop</Link>
        <Link to="/cart"     style={styles.link}>Bag ({totalItems})</Link>
        {user ? (
          <>
            <Link to="/orders" style={styles.link}>Orders</Link>
            <span style={styles.link}>Hi, {user.name.split(' ')[0]}</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        ) : (
          <Link to="/login" style={styles.btn}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav:   { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 40px', background:'#1C1C1C', position:'sticky', top:0, zIndex:100 },
  logo:  { fontFamily:'Georgia,serif', fontSize:'26px', color:'#E8D5A3', letterSpacing:'4px' },
  links: { display:'flex', gap:'24px', alignItems:'center' },
  link:  { color:'#ccc', fontSize:'14px', letterSpacing:'1px' },
  btn:   { background:'#B8860B', color:'#fff', border:'none', padding:'8px 20px', fontSize:'13px', letterSpacing:'1px' },
};