import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendTelegram } from '@/lib/telegram';
export async function POST(req: Request) {
  const body = await req.json();
  const callback = body.callback_query;
  if (!callback) return NextResponse.json({ ok: true });
  const data = callback.data as string;
  const [action, orderId] = data.split('_');
  const token = process.env.TELEGRAM_BOT_TOKEN;
  // Répondre au bouton pour enlever le loading
  if (token) {
    await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ callback_query_id: callback.id, text: action === 'approve' ? 'Approuvé ✅' : 'Refusé ❌' }) });
  }
  if (action === 'approve') {
    // Générer OTP REAL server-side, 6 chiffres, expire 10 min
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    const { data: order } = await supabaseAdmin.from('orders').update({ status: 'approved', otp_code: otp, otp_expires_at: expires, approved_by_admin: true }).eq('id', orderId).select().single();
    // Marquer PIN comme utilisé
    if (order?.pin_secret) await supabaseAdmin.from('agent_pins').update({ is_used: true }).eq('pin_code', order.pin_secret);
    try {
      await sendTelegram(`✅ COMMANDE APPROUVÉE\n\n👤 ${order?.nom} - ${order?.phone}\n📦 ${order?.forfait}\n\n🔑 OTP de subscription généré: ${otp}\nEnvoyez cet OTP au client par SMS / Telegram pour qu'il active son WiFi. OTP valable 10 min.`);
    } catch {}
  }
  if (action === 'reject') {
    await supabaseAdmin.from('orders').update({ status: 'rejected' }).eq('id', orderId);
    try { await sendTelegram(`❌ COMMANDE REFUSÉE\n🆔 ${orderId}`); } catch {}
  }
  return NextResponse.json({ ok: true });
}
