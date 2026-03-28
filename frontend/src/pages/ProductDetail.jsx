import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id }           = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize]       = useState('');
  const [msg, setMsg]         = useState('');
  const { addToCart }         = useCart();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleAdd = () => {
    if (!size) return setMsg('Please select a size');
    addToCart(product, size);
    setMsg('Added to bag!');
    setTimeout(() => setMsg(''), 2000);
  };

  if (!product) return <p style={{ padding:'40px' }}>Loading...</p>;

  return (
    <div style={s.page}>
      <img src={product.image} alt={product.name} style={s.img} />
      <div style={s.info}>
        <p style={s.cat}>{product.category}</p>
        <h1 style={s.name}>{product.name}</h1>
        <p style={s.price}>₹{product.price.toLocaleString('en-IN')}</p>
        <p style={s.desc}>{product.description}</p>

        <p style={s.label}>Select Size</p>
        <div style={s.sizes}>
          {product.sizes.map(sz => (
            <button
              key={sz}
              onClick={() => setSize(sz)}
              style={{ ...s.sizeBtn, ...(size === sz ? s.sizeBtnActive : {}) }}
            >{sz}</button>
          ))}
        </div>

        <button onClick={handleAdd} style={s.addBtn}>Add to Bag</button>
        {msg && <p style={s.msg}>{msg}</p>}
      </div>
    </div>
  );
}

const s = {
  page:         { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', padding:'48px 40px', maxWidth:'1000px', margin:'0 auto' },
  img:          { width:'100%', height:'500px', objectFit:'cover' },
  info:         { display:'flex', flexDirection:'column', gap:'16px' },
  cat:          { fontSize:'12px', color:'#888', textTransform:'uppercase', letterSpacing:'2px' },
  name:         { fontFamily:'Georgia,serif', fontSize:'36px' },
  price:        { fontSize:'24px', color:'#B8860B', fontWeight:'600' },
  desc:         { fontSize:'15px', color:'#555', lineHeight:1.8 },
  label:        { fontSize:'13px', letterSpacing:'1px', textTransform:'uppercase', color:'#888' },
  sizes:        { display:'flex', gap:'10px', flexWrap:'wrap' },
  sizeBtn:      { border:'1px solid #ddd', background:'#fff', padding:'8px 18px', fontSize:'14px', cursor:'pointer' },
  sizeBtnActive:{ border:'1px solid #1C1C1C', background:'#1C1C1C', color:'#fff' },
  addBtn:       { background:'#B8860B', color:'#fff', border:'none', padding:'16px', fontSize:'14px', letterSpacing:'2px', textTransform:'uppercase', marginTop:'8px' },
  msg:          { color:'green', fontSize:'14px' },
};