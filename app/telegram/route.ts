import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.log('Telegram non configuré, commande:', body);
    return NextResponse.json({ ok: true, demo: true });
  }
  let text = '';
  if (body.type === 'NOUVELLE_COMMANDE') {
    text = `📡 NOUVELLE COMMANDE STARLINK DRC\n\n👤 Nom: ${body.nom}\n📱 Airtel: ${body.phone}\n🎂 Âge: ${body.age}\n📦 Forfait: ${body.forfait}\n💰 Prix: ${body.prix === 0 ? 'GRATUIT' : body.prix + ' $'}\n⏳ Validité: ${body.validite}\n\n👉 Approuver / Refuser dans le système`;
  } else if (body.type === 'VERIFICATION_PIN') {
    text = `🔐 VÉRIFICATION PIN SECRET\n\n👤 ${body.nom}\n📱 ${body.phone}\n📦 ${body.forfait} - ${body.prix}$\n\nPIN Secret saisi (masqué). Vérifiez dans votre base.`;
  } else if (body.type === 'ACTIVATION_REUSSIE') {
    text = `✅ ACTIVATION RÉUSSIE\n\n👤 ${body.nom}\n📱 ${body.phone}\n📦 ${body.forfait}\n\nWiFi activé avec succès.`;
  } else {
    text = `📩 Nouvelle activité: ${JSON.stringify(body)}`;
  }
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' })
    });
  } catch (e) { console.error(e); }
  return NextResponse.json({ ok: true });
}
