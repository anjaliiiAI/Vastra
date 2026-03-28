import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, clearCart, totalAmount } = useCart();
  const { user, token }  = useAuth();
  const [address, setAddress] = useState('');
  const [msg, setMsg]         = useState('');
  const navigate              = useNavigate();

  const placeOrder = async () => {
    if (!user)    return setMsg('Please login to place an order');
    if (!address) return setMsg('Please enter a delivery address');
    if (!cart.length) return setMsg('Your bag is empty');

    try {
      await axios.post('http://localhost:5000/api/orders',
        {
          items: cart.map(i => ({ product: i._id, name: i.name, price: i.price, quantity: i.quantity })),
          totalAmount,
          address,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      clearCart();
      setMsg('Order placed successfully!');
      setTimeout(() => navigate('/orders'), 1500);
    } catch (err) {
      setMsg('Error placing order');
    }
  };

  if (!cart.length) return (
    <div style={{ padding:'60px 40px', textAlign:'center' }}>
      <h2 style={{ fontFamily:'Georgia,serif', fontSize:'28px', marginBottom:'12px' }}>Your bag is empty</h2>
      <p style={{ color:'#888' }}>Add some products to continue.</p>
    </div>
  );

  return (
    <div style={s.page}>
      <h1 style={s.title}>Your Bag</h1>
      {cart.map(item => (
        <div key={item._id + item.size} style={s.item}>
          <img src={item.image} alt={item.name} style={s.img} />
          <div style={s.info}>
            <div style={s.name}>{item.name}</div>
            <div style={s.sub}>Size: {item.size} &nbsp;|&nbsp; Qty: {item.quantity}</div>
            <div style={s.price}>₹{(item.price * item.quantity).toLocaleString('en-IN')}</div>
          </div>
          <button onClick={() => removeFromCart(item._id, item.size)} style={s.remove}>Remove</button>
        </div>
      ))}

      <div style={s.total}>Total: ₹{totalAmount.toLocaleString('en-IN')}</div>

      <textarea
        placeholder="Enter delivery address..."
        value={address}
        onChange={e => setAddress(e.target.value)}
        style={s.textarea}
        rows={3}
      />
      <button onClick={placeOrder} style={s.orderBtn}>Place Order</button>
      {msg && <p style={s.msg}>{msg}</p>}
    </div>
  );
}

const s = {
  page:     { padding:'40px', maxWidth:'700px', margin:'0 auto' },
  title:    { fontFamily:'Georgia,serif', fontSize:'32px', marginBottom:'28px' },
  item:     { display:'flex', gap:'16px', alignItems:'center', background:'#fff', border:'1px solid #eee', padding:'16px', marginBottom:'12px' },
  img:      { width:'80px', height:'90px', objectFit:'cover' },
  info:     { flex:1 },
  name:     { fontFamily:'Georgia,serif', fontSize:'17px', marginBottom:'6px' },
  sub:      { fontSize:'13px', color:'#888', marginBottom:'6px' },
  price:    { fontWeight:'600', color:'#B8860B' },
  remove:   { background:'none', border:'1px solid #ddd', padding:'6px 12px', fontSize:'12px', color:'#888' },
  total:    { fontSize:'22px', fontWeight:'600', textAlign:'right', margin:'20px 0', color:'#1C1C1C' },
  textarea: { width:'100%', padding:'12px', border:'1px solid #ddd', fontSize:'14px', marginBottom:'16px', resize:'vertical' },
  orderBtn: { width:'100%', background:'#1C1C1C', color:'#fff', border:'none', padding:'16px', fontSize:'14px', letterSpacing:'2px', textTransform:'uppercase' },
  msg:      { marginTop:'12px', color:'green', fontSize:'14px' },
};