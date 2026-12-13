'use client';
import { useState, useEffect } from 'react';
export default function Activation() {
  const [client, setClient] = useState<any>(null);
  const [forfait, setForfait] = useState<any>(null);
  const [orderId, setOrderId] = useState('');
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);
  useEffect(() => {
    const c = localStorage.getItem('starlink_client');
    const f = localStorage.getItem('starlink_forfait');
    const oid = localStorage.getItem('starlink_order_id');
    if (c) setClient(JSON.parse(c));
    if (f) setForfait(JSON.parse(f));
    if (oid) setOrderId(oid);
  }, []);
  const activer = async () => {
    if (otp.length !== 6) { setMsg('Entrez le code OTP à 6 chiffres'); return; }
    try {
      const res = await fetch('/api/activation', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId, otp }) });
      const data = await res.json();
      if (!data.ok) { setMsg('❌ ' + (data.error || 'OTP incorrect ou expiré')); return; }
      setSuccess(true);
    } catch { setMsg('Erreur serveur'); }
  };
  if (success) {
    return (
      <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16, textAlign: 'center' }}>
        <div style={{ maxWidth: 500, margin: '40px auto', background: '#0f172a', borderRadius: 20, padding: 30, border: '1px solid #22c55e' }}>
          <div style={{ fontSize: 60 }}>✅</div><h1 style={{ color: '#22c55e' }}>WiFi Activé !</h1>
          <p>Forfait: <b>{forfait?.nom}</b></p><p>Validité: <b>{forfait?.validite}</b></p><p>Numéro: <b>{client?.phone}</b></p>
          <div style={{ background: '#0b1120', padding: 14, borderRadius: 12, marginTop: 16 }}><div>Nom WiFi: <b>STARLINK-DRC</b></div><div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>Votre internet est maintenant actif.</div></div>
          <a href="/" style={{ display: 'block', background: '#38bdf8', color: '#000', padding: 14, borderRadius: 12, fontWeight: 900, textDecoration: 'none', marginTop: 20 }}>Nouvelle Commande</a>
        </div>
      </div>
    );
  }
  const input: any = { width: '100%', background: '#0b1120', border: '1px solid #1e293b', color: '#fff', padding: 16, borderRadius: 12, marginTop: 6, textAlign: 'center', fontSize: 22, fontWeight: 900, letterSpacing: 6, boxSizing: 'border-box' };
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16 }}>
      <div style={{ maxWidth: 500, margin: '0 auto', paddingTop: 20 }}>
        <div style={{ background: '#0f172a', borderRadius: 20, padding: 20, border: '1px solid #1e293b' }}>
          <h2 style={{ margin: 0 }}>Étape 4 / 4 - Activation</h2>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>Entrez l'OTP de subscription reçu par SMS / Telegram pour activer votre WiFi</p>
          <div style={{ background: 'rgba(56,189,248,0.1)', padding: 12, borderRadius: 12, marginTop: 14, fontSize: 13 }}>📩 OTP envoyé pour le forfait <b>{forfait?.nom}</b> au <b>{client?.phone}</b>. Valable 10 minutes.</div>
          <p style={{ marginTop: 16 }}>Code OTP - Subscription</p>
          <input value={otp} onChange={e => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))} placeholder="000000" maxLength={6} style={input} />
          {msg && <div style={{ background: 'rgba(239,68,68,0.15)', padding: 10, borderRadius: 10, marginTop: 12, fontSize: 13 }}>{msg}</div>}
          <button onClick={activer} style={{ width: '100%', background: '#22c55e', color: '#000', border: 'none', padding: 15, borderRadius: 12, fontWeight: 900, marginTop: 16 }}>Activer Mon WiFi 🚀</button>
        </div>
      </div>
    </div>
  );
      }
