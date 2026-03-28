import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function Products() {
  const [products, setProducts]   = useState([]);
  const [search,   setSearch]     = useState('');
  const [category, setCategory]   = useState('');
  const [maxPrice, setMaxPrice]   = useState('');
  const [searchParams]            = useSearchParams();

  useEffect(() => {
    const cat = searchParams.get('category') || '';
    setCategory(cat);
    fetchProducts(cat, '', '');
  }, []);

  const fetchProducts = async (cat, q, max) => {
    try {
      const params = {};
      if (cat) params.category = cat;
      if (q)   params.search   = q;
      if (max) params.maxPrice = max;
      const res = await axios.get('http://localhost:5000/api/products', { params });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFilter = () => fetchProducts(category, search, maxPrice);

  return (
    <div style={s.page}>
      {/* Filters */}
      <div style={s.filters}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={s.input}
        />
        <select value={category} onChange={e => setCategory(e.target.value)} style={s.input}>
          <option value="">All Categories</option>
          <option value="kurta">Kurtas</option>
          <option value="saree">Sarees</option>
          <option value="ethnic">Ethnic</option>
          <option value="western">Western</option>
        </select>
        <input
          placeholder="Max Price (₹)"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
          type="number"
          style={s.input}
        />
        <button onClick={handleFilter} style={s.btn}>Apply</button>
      </div>

      {/* Grid */}
      <div style={s.grid}>
        {products.map(p => (
          <Link to={`/products/${p._id}`} key={p._id} style={s.cardLink}>
            <div style={s.card}>
              <img src={p.image} alt={p.name} style={s.img} />
              <div style={s.info}>
                <div style={s.name}>{p.name}</div>
                <div style={s.price}>₹{p.price.toLocaleString('en-IN')}</div>
                <div style={s.cat}>{p.category}</div>
              </div>
            </div>
          </Link>
        ))}
        {products.length === 0 && <p style={{ color:'#888' }}>No products found.</p>}
      </div>
    </div>
  );
}

const s = {
  page:     { padding:'40px' },
  filters:  { display:'flex', gap:'12px', marginBottom:'32px', flexWrap:'wrap' },
  input:    { padding:'10px 14px', border:'1px solid #ddd', fontSize:'14px', minWidth:'160px' },
  btn:      { background:'#1C1C1C', color:'#fff', border:'none', padding:'10px 24px', fontSize:'14px' },
  grid:     { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'24px' },
  cardLink: { textDecoration:'none', color:'#1C1C1C' },
  card:     { background:'#fff', border:'1px solid #eee', overflow:'hidden', transition:'transform .2s' },
  img:      { width:'100%', height:'260px', objectFit:'cover' },
  info:     { padding:'16px' },
  name:     { fontFamily:'Georgia,serif', fontSize:'17px', marginBottom:'6px' },
  price:    { color:'#B8860B', fontWeight:'600', fontSize:'16px', marginBottom:'4px' },
  cat:      { fontSize:'12px', color:'#888', textTransform:'capitalize' },
};