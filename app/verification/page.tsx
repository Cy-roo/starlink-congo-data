'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function Verification() {
  const router = useRouter();
  const [client, setClient] = useState<any>(null);
  const [forfait, setForfait] = useState<any>(null);
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');
  const [waiting, setWaiting] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => {
    const c = localStorage.getItem('starlink_client');
    const f = localStorage.getItem('starlink_forfait');
    const oid = localStorage.getItem('starlink_order_id');
    if (!c || !f || !oid) router.push('/');
    else { setClient(JSON.parse(c)); setForfait(JSON.parse(f)); setOrderId(oid); setPhone(JSON.parse(c).phone); }
  }, []);
  // Polling kila 3 sec kuangalia kama admin ame-approve Telegram
  useEffect(() => {
    if (!waiting || !orderId) return;
    const t = setInterval(async () => {
      try {
        const res = await fetch(`/api/order?orderId=${orderId}`);
        const data = await res.json();
        if (data.order?.status === 'approved') { setStatus('approved'); clearInterval(t); router.push('/activation'); }
        if (data.order?.status === 'rejected') { setStatus('rejected'); setMsg('❌ PIN Secret incorrect. Demande refusée par l\'admin. Contactez votre agent.'); setWaiting(false); clearInterval(t); }
      } catch {}
    }, 3000);
    return () => clearInterval(t);
  }, [waiting, orderId]);
  const verifier = async () => {
    if (!phone || phone.length < 12) { setMsg('Numéro invalide'); return; }
    if (!pin || pin.length < 4) { setMsg('Entrez votre PIN Secret fourni par l\'agent'); return; }
    setWaiting(true); setMsg('Envoi à Telegram pour approbation...');
    try {
      const res = await fetch('/api/verify-pin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId, phone, pin }) });
      const data = await res.json();
      if (!data.ok) { setMsg('❌ ' + (data.error || 'Erreur')); setWaiting(false); return; }
      setMsg('✅ Demande envoyée. En attente d\'approbation de l\'admin sur Telegram. Ne fermez pas cette page.');
    } catch { setMsg('Erreur serveur'); setWaiting(false); }
  };
  if (!client) return <div style={{ color: '#fff', padding: 20 }}>Chargement...</div>;
  const input: any = { width: '100%', background: '#0b1120', border: '1px solid #1e293b', color: '#fff', padding: 14, borderRadius: 12, marginTop: 6, boxSizing: 'border-box', fontSize: 15 };
  return (
    <div style={{ minHeight: '100vh', background: '#050816', color: '#fff', padding: 16 }}>
      <div style={{ maxWidth: 500, margin: '0 auto', paddingTop: 20 }}>
        <div style={{ background: '#0f172a', borderRadius: 18, padding: 16, border: '1px solid #1e293b', textAlign: 'center' }}>
          <b style={{ fontSize: 22 }}>{forfait?.nom} - {forfait?.prix === 0 ? 'GRATUIT' : forfait?.prix + ' $'}</b>
          <div style={{ fontSize: 12, color: '#38bdf8' }}>Validité: {forfait?.validite}</div>
        </div>
        <div style={{ background: '#0f172a', borderRadius: 20, padding: 20, marginTop: 14, border: '1px solid #1e293b' }}>
          <h2 style={{ margin: 0 }}>Étape 3 / 4 - Vérification</h2>
          <p style={{ fontSize: 13, color: '#94a3b8' }}>Numéro Airtel + PIN Secret fourni par l'agent</p>
          <p style={{ marginTop: 16 }}>Numéro Airtel RDC</p><input value={phone} onChange={e => setPhone(e.target.value)} placeholder="24399XXXXXXX" style={input} />
          <p style={{ marginTop: 14 }}>PIN Secret</p><input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="••••" style={input} />
          <p style={{ fontSize: 11, color: '#facc15', marginTop: 6 }}>⚠️ PIN Secret fourni par VOTRE AGENT. Ce n'est PAS le PIN Airtel Money. Ne partagez jamais votre PIN Airtel Money.</p>
          {msg && <div style={{ background: 'rgba(250,204,21,0.1)', padding: 10, borderRadius: 10, marginTop: 12, fontSize: 13 }}>{msg}</div>}
          {!waiting ? (
            <button onClick={verifier} style={{ width: '100%', background: '#38bdf8', color: '#000', border: 'none', padding: 15, borderRadius: 12, fontWeight: 900, marginTop: 16 }}>Vérifier & Envoyer pour Approbation →</button>
          ) : (
            <div style={{ marginTop: 14, textAlign: 'center' }}>
              <div style={{ fontSize: 30 }}>⏳</div>
              <p style={{ fontSize: 13 }}>En attente d'approbation... L'admin vérifie votre PIN sur Telegram. Cette page se met à jour automatiquement.</p>
              <p style={{ fontSize: 11, color: '#94a3b8' }}>Statut: {status || 'pending'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
