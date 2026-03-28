import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm]   = useState({ name:'', email:'', password:'' });
  const [error, setError] = useState('');
  const { login }         = useAuth();
  const navigate          = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>Create Account</h1>
        <form onSubmit={handleSubmit} style={s.form}>
          <input placeholder="Full Name" value={form.name}
            onChange={e => setForm({...form, name: e.target.value})} style={s.input} required />
          <input placeholder="Email" type="email" value={form.email}
            onChange={e => setForm({...form, email: e.target.value})} style={s.input} required />
          <input placeholder="Password" type="password" value={form.password}
            onChange={e => setForm({...form, password: e.target.value})} style={s.input} required />
          {error && <p style={s.error}>{error}</p>}
          <button type="submit" style={s.btn}>Register</button>
        </form>
        <p style={s.switch}>Already have an account? <Link to="/login" style={s.link}>Login</Link></p>
      </div>
    </div>
  );
}

const s = {
  page:  { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh', background:'#FAF7F2' },
  card:  { background:'#fff', padding:'48px', width:'100%', maxWidth:'400px', border:'1px solid #eee' },
  title: { fontFamily:'Georgia,serif', fontSize:'28px', marginBottom:'28px', textAlign:'center' },
  form:  { display:'flex', flexDirection:'column', gap:'14px' },
  input: { padding:'12px', border:'1px solid #ddd', fontSize:'14px' },
  btn:   { background:'#1C1C1C', color:'#fff', border:'none', padding:'14px', fontSize:'14px', letterSpacing:'1px' },
  error: { color:'red', fontSize:'13px' },
  switch:{ marginTop:'20px', textAlign:'center', fontSize:'14px', color:'#888' },
  link:  { color:'#B8860B' },
};