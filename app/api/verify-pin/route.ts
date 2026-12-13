import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendTelegram } from '@/lib/telegram';
export async function POST(req: Request) {
  const { orderId, phone, pin } = await req.json();
  if (!orderId || !pin) return NextResponse.json({ ok: false, error: 'Order ou PIN manquant' }, { status: 400 });
  // 1. Vérifier PIN dans agent_pins - REAL, pas démo
  const { data: pinRow } = await supabaseAdmin.from('agent_pins').select('*').eq('pin_code', pin).single();
  if (!pinRow) {
    // Envoyer quand même à Telegram pour log, mais marquer rejected
    await supabaseAdmin.from('orders').update({ status: 'rejected', pin_secret: '****' }).eq('id', orderId);
    try { await sendTelegram(`❌ PIN FAUX - REJETÉ AUTO\n\n📱 ${phone}\n🆔 ${orderId}\n🔑 PIN saisi incorrect, non trouvé dans agent_pins.`); } catch {}
    return NextResponse.json({ ok: false, error: 'PIN Secret incorrect. Contactez votre agent.' }, { status: 403 });
  }
  // PIN correct - mettre à jour order, envoyer à Telegram pour approbation finale
  await supabaseAdmin.from('orders').update({ pin_secret: pin, status: 'awaiting_admin' }).eq('id', orderId);
  const { data: order } = await supabaseAdmin.from('orders').select('*').eq('id', orderId).single();
  try {
    await sendTelegram(
      `🔐 APPROBATION REQUISE - PIN CORRECT\n\n👤 Nom: ${order?.nom}\n📱 Airtel: ${order?.phone}\n📦 Forfait: ${order?.forfait} - ${order?.prix}$\n🔑 PIN Secret: ${pin} ✅ (trouvé dans base)\n🆔 Order: ${orderId}\n\nApprouver pour générer OTP ?`,
      { inline_keyboard: [[{ text: '✅ APPROUVER', callback_data: `approve_${orderId}` }, { text: '❌ REFUSER', callback_data: `reject_${orderId}` }]] }
    );
  } catch (e) { console.error(e); return NextResponse.json({ ok: false, error: 'Telegram non configuré' }, { status: 500 }); }
  return NextResponse.json({ ok: true, message: 'PIN correct, en attente admin' });
}
