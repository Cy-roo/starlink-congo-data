import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { sendTelegram } from '@/lib/telegram';
export async function POST(req: Request) {
  const { orderId, otp } = await req.json();
  if (!orderId || !otp) return NextResponse.json({ ok: false, error: 'OTP manquant' }, { status: 400 });
  const { data: order } = await supabaseAdmin.from('orders').select('*').eq('id', orderId).single();
  if (!order) return NextResponse.json({ ok: false, error: 'Commande introuvable' }, { status: 404 });
  if (order.status !== 'approved') return NextResponse.json({ ok: false, error: 'Commande non approuvée par l\'admin' }, { status: 403 });
  if (order.otp_code !== otp) return NextResponse.json({ ok: false, error: 'OTP incorrect' }, { status: 403 });
  if (order.otp_expires_at && new Date(order.otp_expires_at) < new Date()) return NextResponse.json({ ok: false, error: 'OTP expiré. Demandez un nouveau OTP.' }, { status: 403 });
  await supabaseAdmin.from('orders').update({ status: 'activated' }).eq('id', orderId);
  try { await sendTelegram(`✅ ACTIVATION RÉUSSIE\n\n👤 ${order.nom} - ${order.phone}\n📦 ${order.forfait}\nWiFi activé.`); } catch {}
  return NextResponse.json({ ok: true });
                            }
