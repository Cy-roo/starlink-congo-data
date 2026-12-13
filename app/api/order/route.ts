import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendTelegram } from '@/lib/telegram';
export async function POST(req: Request) {
  const { nom, phone, age, forfait, prix, validite } = await req.json();
  if (!nom || !phone || !age || !forfait) return NextResponse.json({ ok: false, error: 'Champs manquants' }, { status: 400 });
  const { data, error } = await supabaseAdmin.from('orders').insert([{ nom, phone, age, forfait, prix, validite, status: 'pending' }]).select().single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  try {
    await sendTelegram(`📡 NOUVELLE COMMANDE STARLINK DRC\n\n👤 Nom: ${nom}\n📱 Airtel: ${phone}\n🎂 Âge: ${age}\n📦 Forfait: ${forfait} - ${prix === 0 ? 'GRATUIT' : prix + ' $'}\n⏳ Validité: ${validite}\n🆔 Order: ${data.id}\n\nLe client va entrer son PIN Secret.`);
  } catch (e) { console.error('Telegram fail', e); }
  return NextResponse.json({ ok: true, order: data });
}
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get('orderId');
  if (!orderId) return NextResponse.json({ ok: false }, { status: 400 });
  const { data } = await supabaseAdmin.from('orders').select('*').eq('id', orderId).single();
  return NextResponse.json({ ok: true, order: data });
    }
