import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const { token, user }     = useAuth();
  const navigate            = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    axios.get('http://localhost:5000/api/orders/myorders',
      { headers: { Authorization: `Bearer ${token}` } }
    ).then(res => setOrders(res.data))
     .catch(err => console.error(err));
  }, []);

  if (!orders.length) return (
    <div style={{ padding:'60px 40px', textAlign:'center' }}>
      <h2 style={{ fontFamily:'Georgia,serif', fontSize:'28px' }}>No orders yet</h2>
    </div>
  );

  return (
    <div style={s.page}>
      <h1 style={s.title}>My Orders</h1>
      {orders.map(order => (
        <div key={order._id} style={s.card}>
          <div style={s.header}>
            <span style={s.orderId}>Order #{order._id.slice(-6).toUpperCase()}</span>
            <span style={s.status}>{order.status}</span>
          </div>
          {order.items.map((item, i) => (
            <div key={i} style={s.item}>
              <span>{item.name}</span>
              <span>Qty: {item.quantity}</span>
              <span>₹{item.price.toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={s.total}>Total: ₹{order.totalAmount.toLocaleString('en-IN')}</div>
          <div style={s.address}>📍 {order.address}</div>
        </div>
      ))}
    </div>
  );
}

const s = {
  page:    { padding:'40px', maxWidth:'700px', margin:'0 auto' },
  title:   { fontFamily:'Georgia,serif', fontSize:'32px', marginBottom:'28px' },
  card:    { background:'#fff', border:'1px solid #eee', padding:'20px', marginBottom:'16px' },
  header:  { display:'flex', justifyContent:'space-between', marginBottom:'14px' },
  orderId: { fontWeight:'600', fontSize:'15px' },
  status:  { background:'#E8F5E9', color:'#2E7D32', padding:'4px 12px', fontSize:'12px', borderRadius:'12px' },
  item:    { display:'flex', justifyContent:'space-between', fontSize:'14px', color:'#555', padding:'6px 0', borderBottom:'1px solid #f5f5f5' },
  total:   { textAlign:'right', fontWeight:'600', color:'#B8860B', marginTop:'12px', fontSize:'16px' },
  address: { fontSize:'13px', color:'#888', marginTop:'8px' },
};