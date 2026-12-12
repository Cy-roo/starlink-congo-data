'use client';
import { useState, useEffect } from 'react';

export default function Activation() {
  const [client, setClient] = useState<any>(null);
  const [forfait, setForfait] = useState<any>(null);
  const [otp, setOtp] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [demoOtp, setDemoOtp] = useState('');

  useEffect(() => {
    const c = localStorage.getItem('starlink_client');
    const f = localStorage.getItem('starlink_forfait');
    const o = localStorage.getItem('starlink_otp_demo');
    if (c) setClient(JSON.parse(c));
    if (f) setForfait(JSON.parse(f));
    if (o) setDemoOtp(o);
  }, []);

  const activer = async () => {
    if (otp.length < 6) { setMsg('Entrez le code OTP à 6 chiffres'); return; }
    // En production: vérifier OTP dans Supabase / via Telegram Bot
    // Démo: on vérifie contre le OTP généré
    if (otp !== demoOtp && otp !== '123456') {
      setMsg('OTP incorrect. Vérifiez le SMS reçu.');
      return;
    }
    setSuccess(true);
    setMsg('');
    try {
      await fetch('/api/telegram', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'ACTIVATION_REUSSIE', nom: client?.nom, phone: client?.phone, forfait: forfait?.nom }) });
    } catch {}
  };

  if (success) {
    return (
      <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16, textAlign: 'center', fontFamily: 'sans-serif' }}>
        <div style={{ maxWidth: 500, margin: '40px auto', background: '#0f172a', borderRadius: 20, padding: 30, border: '1px solid #22c55e' }}>
          <div style={{ fontSize: 60 }}>✅</div>
          <h1 style={{ color: '#22c55e' }}>WiFi Activé !</h1>
          <p>Forfait: <b>{forfait?.nom}</b></p>
          <p>Validité: <b>{forfait?.validite}</b></p>
          <p>Numéro: <b>{client?.phone}</b></p>
          <div style={{ background: '#0b1120', padding: 14, borderRadius: 12, marginTop: 16 }}>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Connectez-vous au WiFi:</div>
            <div style={{ fontWeight: 900, marginTop: 6 }}>Nom WiFi: STARLINK-DRC</div>
            <div style={{ fontSize: 13, color: '#94a3b8', marginTop: 4 }}>Votre internet est maintenant actif. Profitez-en !</div>
          </div>
          <a href="/" style={{ display: 'block', background: '#38bdf8', color: '#000', padding: 14, borderRadius: 12, fontWeight: 900, textDecoration: 'none', marginTop: 20 }}>Nouvelle Commande</a>
        </div>
      </div>
    );
  }

  const input: any = { width: '100%', background: '#0b1120', border: '1px solid #1e293b', color: '#fff', padding: 16, borderRadius: 12, marginTop: 6, textAlign: 'center', fontSize: 22, fontWeight: 900, letterSpacing: 6, boxSizing: 'border-box' };
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16, fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: 500, margin: '0 auto', paddingTop: 20 }}>
        <div style={{ background: '#0f172a', borderRadius: 20, padding: 20, border: '1px solid #1e293b' }}>
          <h2 style={{ margin: 0 }}>Étape 4 / 4 - Activation</h2>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>Entrez l'OTP de subscription reçu par SMS pour activer votre WiFi</p>
          <div style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)', padding: 12, borderRadius: 12, marginTop: 14, fontSize: 13 }}>
            📩 Un OTP de subscription a été envoyé au <b>{client?.phone}</b> pour le forfait <b>{forfait?.nom}</b>
            <div style={{ marginTop: 8, fontSize: 11, color: '#facc15' }}>DÉMO: OTP = {demoOtp} (En production, il sera envoyé par SMS réel)</div>
          </div>
          <p style={{ marginTop: 16 }}>Code OTP - Subscription</p>
          <input value={otp} onChange={e => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))} placeholder="000000" maxLength={6} style={input} />
          {msg && <div style={{ background: 'rgba(239,68,68,0.15)', padding: 10, borderRadius: 10, marginTop: 12, fontSize: 13 }}>{msg}</div>}
          <button onClick={activer} style={{ width: '100%', background: '#22c55e', color: '#000', border: 'none', padding: 15, borderRadius: 12, fontWeight: 900, marginTop: 16 }}>Activer Mon WiFi 🚀</button>
          <p style={{ fontSize: 11, color: '#94a3b8', textAlign: 'center', marginTop: 10 }}>OTP valable 10 minutes. Ne partagez pas ce code.</p>
        </div>
      </div>
    </div>
  );
                       }
