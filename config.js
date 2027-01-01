// Public configuration only. The anon/publishable key is safe in the browser
// because Row Level Security protects the data. NEVER put the service_role
// (secret) key here — it belongs only in the Edge Function environment.
//
// Fill these two values from Supabase Dashboard → Project Settings → API:
//   SUPABASE_URL      = Project URL   (https://xxxx.supabase.co)
//   SUPABASE_ANON_KEY = anon / publishable key
// While they still contain YOUR_ placeholders the site runs in DEMO mode
// (sample data stored in this browser only) so the design can be reviewed.
window.TURJUMAN_CONFIG = {
  SUPABASE_URL: "https://etbidwoyqkptwlljzflh.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_o6f7sFnbswBySF2PadNY6w_zZPlp44b",
  // Username logins are mapped to synthetic emails: username@this-domain.
  // It does not need to be a real mailbox; accounts are created by admin.
  USERNAME_DOMAIN: "turjuman.local",
  WHATSAPP: "966581022650",
  EMAIL: "rattilquranacademy93@gmail.com"
};
