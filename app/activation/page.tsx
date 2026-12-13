'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
const FORFAITS = [
  { nom: '5 Go Gratuit', prix: 0, validite: '7 Jours', desc: 'Offre de bienvenue', badge: 'GRATUIT', color: '#22c55e' },
  { nom: '20 Go', prix: 5, validite: '14 Jours', desc: 'Navigation + WhatsApp', badge: 'POPULAIRE', color: '#38bdf8' },
  { nom: '35 Go', prix: 7, validite: '14 Jours', desc: 'Vidéos + réseaux sociaux', badge: '', color: '#a78bfa' },
  { nom: '50 Go', prix: 10, validite: '30 Jours', desc: 'Famille - streaming', badge: 'MEILLEUR', color: '#facc15' },
  { nom: '100 Go', prix: 20, validite: '90 Jours', desc: 'Business - 3 mois', badge: 'PREMIUM', color: '#f472b6' },
];
export default function Forfaits() {
  const router = useRouter();
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => {
    const c = localStorage.getItem('starlink_client');
    if (!c) router.push('/');
    else setClient(JSON.parse(c));
  }, []);
  const choisir = async (f: any) => {
    setLoading(true); setMsg('');
    try {
      const res = await fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nom: client.nom, phone: client.phone, age: Number(client.age), forfait: f.nom, prix: f.prix, validite: f.validite }) });
      const data = await res.json();
      if (!data.ok) { setMsg(data.error || 'Erreur création commande'); setLoading(false); return; }
      localStorage.setItem('starlink_order_id', data.order.id);
      localStorage.setItem('starlink_forfait', JSON.stringify(f));
      router.push('/verification');
    } catch { setMsg('Erreur serveur'); setLoading(false); }
  };
  if (!client) return <div style={{ color: '#fff', padding: 20 }}>Chargement...</div>;
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16 }}>
      <div style={{ maxWidth: 550, margin: '0 auto' }}>
        <a href="/" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: 13 }}>← Retour</a>
        <h1 style={{ fontSize: 24 }}>Bonjour, {client.nom} 👋</h1>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>{client.phone} | Étape 2 / 4</p>
        {msg && <div style={{ background: 'rgba(239,68,68,0.15)', padding: 10, borderRadius: 10, marginTop: 10, fontSize: 13 }}>{msg}</div>}
        {FORFAITS.map(f => (
          <div key={f.nom} style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 18, padding: 16, marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><div style={{ display: 'flex', gap: 8, alignItems: 'center' }}><b style={{ fontSize: 18 }}>{f.nom}</b>{f.badge && <span style={{ background: f.color, color: '#000', fontSize: 10, fontWeight: 900, padding: '3px 8px', borderRadius: 20 }}>{f.badge}</span>}</div><div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{f.desc}</div><div style={{ fontSize: 12, color: '#38bdf8', marginTop: 4 }}>Validité: {f.validite}</div></div>
            <div style={{ textAlign: 'right' }}><div style={{ fontSize: 22, fontWeight: 900, color: f.color }}>{f.prix === 0 ? 'GRATUIT' : f.prix + ' $'}</div><button onClick={() => choisir(f)} disabled={loading} style={{ background: f.color, border: 'none', padding: '10px 16px', borderRadius: 10, fontWeight: 800, marginTop: 8 }}>{loading ? '...' : 'Choisir →'}</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}
