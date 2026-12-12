'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const FORFAITS = [
  { id: 'free', nom: '5 Go Gratuit', prix: 0, validite: '7 Jours', desc: 'Offre de bienvenue - 1 fois seulement', badge: 'GRATUIT', color: '#22c55e' },
  { id: '20gb', nom: '20 Go', prix: 5, validite: '14 Jours', desc: 'Pour navigation + WhatsApp', badge: 'POPULAIRE', color: '#38bdf8' },
  { id: '35gb', nom: '35 Go', prix: 7, validite: '14 Jours', desc: 'Pour vidéos + réseaux sociaux', badge: '', color: '#a78bfa' },
  { id: '50gb', nom: '50 Go', prix: 10, validite: '30 Jours', desc: 'Pour famille - streaming', badge: 'MEILLEUR', color: '#facc15' },
  { id: '100gb', nom: '100 Go', prix: 20, validite: '90 Jours', desc: 'Pour business - illimité 3 mois', badge: 'PREMIUM', color: '#f472b6' },
];

export default function Forfaits() {
  const router = useRouter();
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const c = localStorage.getItem('starlink_client');
    if (!c) router.push('/');
    else setClient(JSON.parse(c));
  }, []);

  const choisir = async (f: any) => {
    setLoading(true);
    localStorage.setItem('starlink_forfait', JSON.stringify(f));
    // Envoyer à Telegram pour approbation
    try {
      await fetch('/api/telegram', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'NOUVELLE_COMMANDE',
          nom: client?.nom, phone: client?.phone, age: client?.age,
          forfait: f.nom, prix: f.prix, validite: f.validite
        })
      });
    } catch {}
    router.push('/verification');
  };

  if (!client) return <div style={{ color: '#fff', padding: 20 }}>Chargement...</div>;
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16, fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: 550, margin: '0 auto' }}>
        <a href="/" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: 13 }}>← Retour</a>
        <h1 style={{ fontSize: 24, marginTop: 10 }}>Bonjour, {client.nom} 👋</h1>
        <p style={{ color: '#94a3b8', fontSize: 13 }}>Numéro: {client.phone} | Étape 2 / 4 - Choisissez votre forfait</p>
        {FORFAITS.map(f => (
          <div key={f.id} style={{ background: '#0f172a', border: `1px solid ${f.id === 'free' ? '#22c55e' : '#1e293b'}`, borderRadius: 18, padding: 16, marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <b style={{ fontSize: 18 }}>{f.nom}</b>
                {f.badge && <span style={{ background: f.color, color: '#000', fontSize: 10, fontWeight: 900, padding: '3px 8px', borderRadius: 20 }}>{f.badge}</span>}
              </div>
              <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>{f.desc}</div>
              <div style={{ fontSize: 12, color: '#38bdf8', marginTop: 4 }}>Validité: {f.validite} | Airtel RDC</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: f.color }}>{f.prix === 0 ? 'GRATUIT' : f.prix + ' $'}</div>
              <button onClick={() => choisir(f)} disabled={loading} style={{ background: f.color, border: 'none', padding: '10px 16px', borderRadius: 10, fontWeight: 800, marginTop: 8 }}>{loading ? '...' : 'Choisir →'}</button>
            </div>
          </div>
        ))}
        <p style={{ fontSize: 11, color: '#64748b', textAlign: 'center', marginTop: 14 }}>Après choix, votre commande sera envoyée pour approbation. Vous recevrez un PIN Secret de l'agent.</p>
      </div>
    </div>
  );
    }
