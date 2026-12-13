# STARLINK DRC - REAL
Flow REAL: Détails -> Forfaits (crée order Supabase) -> PIN Secret (vérifié dans agent_pins) -> Telegram Approve/Reject (webhook) -> OTP généré server-side -> Activation (vérifié server-side)
Env: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, NEXT_PUBLIC_APP_URL
Webhook Telegram: https://TON-DOMAINE.vercel.app/api/telegram/webhook - à configurer dans BotFather via https://api.telegram.org/botTOKEN/setWebhook?url=...
PIN Secret = code fourni par agent, PAS PIN Airtel Money. OTP = code subscription, PAS OTP Airtel.
