'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [nom, setNom] = useState('');
  const [phone, setPhone] = useState('243');
  const [age, setAge] = useState('');
  const [msg, setMsg] = useState('');

  const continuer = () => {
    if (!nom || nom.length < 3) { setMsg('Veuillez entrer votre nom complet'); return; }
    if (!phone || phone.length < 12) { setMsg('Veuillez entrer un numéro Airtel valide RDC (243...)'); return; }
    if (!age || Number(age) < 18) { setMsg('Vous devez avoir 18 ans ou plus'); return; }
    localStorage.setItem('starlink_client', JSON.stringify({ nom, phone, age }));
    router.push('/forfaits');
  };

  const input: any = { width: '100%', background: '#0b1120', border: '1px solid #1e293b', color: '#fff', padding: 14, borderRadius: 12, marginTop: 6, boxSizing: 'border-box', fontSize: 15 };
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16, fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: 500, margin: '0 auto', paddingTop: 20 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 42, fontWeight: 900 }}>📡 STARLINK</div>
          <div style={{ color: '#38bdf8', fontWeight: 800, marginTop: 4 }}>PACKAGES - RDC UNIQUEMENT</div>
          <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 6 }}>Uniquement pour les lignes Airtel - RDC</div>
          <div style={{ display: 'inline-block', background: '#ef4444', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 800, marginTop: 10 }}>AIRTEL ONLY 🇨🇩</div>
        </div>
        <div style={{ background: '#0f172a', borderRadius: 20, padding: 20, marginTop: 20, border: '1px solid #1e293b' }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Étape 1 / 4 - Vos Détails</h2>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>Remplissez vos informations pour continuer</p>
          <p style={{ marginTop: 16 }}>Nom Complet</p>
          <input value={nom} onChange={e => setNom(e.target.value)} placeholder="Ex: Jean Kabila" style={input} />
          <p style={{ marginTop: 14 }}>Numéro Airtel RDC</p>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="24399XXXXXXX" style={input} />
          <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>Format: 243 + 9 chiffres. Ex: 243997123456</p>
          <p style={{ marginTop: 14 }}>Âge</p>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} placeholder="18+" style={input} />
          {msg && <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.4)', padding: 10, borderRadius: 10, marginTop: 14, fontSize: 13 }}>{msg}</div>}
          <button onClick={continuer} style={{ width: '100%', background: '#38bdf8', color: '#000', border: 'none', padding: 15, borderRadius: 12, fontWeight: 900, marginTop: 18, fontSize: 16 }}>Continuer → Voir les Forfaits</button>
          <p style={{ fontSize: 11, color: '#64748b', textAlign: 'center', marginTop: 12 }}>En continuant, vous acceptez les conditions. 18+ uniquement.</p>
        </div>
      </div>
    </div>
  );
          }
