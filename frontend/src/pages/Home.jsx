import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <div style={s.hero}>
        <div style={s.heroText}>
          <p style={s.tag}>New Collection — 2026</p>
          <h1 style={s.title}>Wear the Soul<br /><em>of Bharat</em></h1>
          <p style={s.sub}>Heritage textiles. Modern silhouettes. Made for India.</p>
          <Link to="/products" style={s.heroBtnLink}>
            <button style={s.heroBtn}>Shop Now</button>
          </Link>
        </div>
      </div>

      {/* Categories */}
      <div style={s.section}>
        <h2 style={s.sectionTitle}>Shop by Category</h2>
        <div style={s.catGrid}>
          {[
            { label: 'Kurtas',      emoji: '👘', cat: 'kurta'   },
            { label: 'Sarees',      emoji: '🥻', cat: 'saree'   },
            { label: 'Ethnic Wear', emoji: '🎀', cat: 'ethnic'  },
            { label: 'Western',     emoji: '👔', cat: 'western' },
          ].map(c => (
            <Link to={`/products?category=${c.cat}`} key={c.cat} style={s.catCard}>
              <div style={s.catEmoji}>{c.emoji}</div>
              <div style={s.catLabel}>{c.label}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Banner */}
      <div style={s.banner}>
        <div>
          <h2 style={s.bannerTitle}>Festival Season Sale</h2>
          <p style={s.bannerSub}>Up to 40% off on ethnic wear</p>
        </div>
        <Link to="/products?category=ethnic" style={s.bannerBtn}>Shop Ethnic</Link>
      </div>
    </div>
  );
}

const s = {
  hero:       { background:'#1C1C1C', color:'#fff', padding:'80px 40px', minHeight:'420px', display:'flex', alignItems:'center' },
  heroText:   { maxWidth:'500px' },
  tag:        { color:'#B8860B', fontSize:'12px', letterSpacing:'3px', textTransform:'uppercase', marginBottom:'16px' },
  title:      { fontFamily:'Georgia,serif', fontSize:'60px', lineHeight:1.1, color:'#FAF7F2', marginBottom:'20px' },
  sub:        { fontSize:'15px', color:'#aaa', lineHeight:1.7, marginBottom:'32px' },
  heroBtnLink:{ textDecoration:'none' },
  heroBtn:    { background:'#B8860B', color:'#fff', border:'none', padding:'14px 36px', fontSize:'13px', letterSpacing:'2px', textTransform:'uppercase' },
  section:    { padding:'60px 40px' },
  sectionTitle:{ fontFamily:'Georgia,serif', fontSize:'36px', marginBottom:'32px' },
  catGrid:    { display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'16px' },
  catCard:    { background:'#fff', border:'1px solid #E0D8CC', padding:'32px 16px', textAlign:'center', textDecoration:'none', color:'#1C1C1C', transition:'transform .2s' },
  catEmoji:   { fontSize:'48px', marginBottom:'12px' },
  catLabel:   { fontFamily:'Georgia,serif', fontSize:'20px' },
  banner:     { background:'#8B3A3A', color:'#fff', padding:'48px 40px', display:'flex', justifyContent:'space-between', alignItems:'center' },
  bannerTitle:{ fontFamily:'Georgia,serif', fontSize:'32px', marginBottom:'8px' },
  bannerSub:  { fontSize:'14px', opacity:.8 },
  bannerBtn:  { background:'#fff', color:'#8B3A3A', padding:'14px 32px', fontSize:'13px', letterSpacing:'1px', fontWeight:'600', textDecoration:'none' },
};