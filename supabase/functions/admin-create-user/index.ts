// Edge Function: admin creates teacher/student/parent/admin accounts.
// Deploy: Supabase Dashboard → Edge Functions → New function → name it
// "admin-create-user" → paste this file → Deploy.
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are injected automatically by
// Supabase. The service-role key NEVER goes in the website code.
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const USERNAME_DOMAIN = "turjuman.local";
const ageGroupOf = (age: number) => age <= 6 ? "4-6" : age <= 9 ? "7-9" : age <= 12 ? "10-12" : age <= 17 ? "13-17" : "18+";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // caller must be a signed-in admin
    const token = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    const { data: caller, error: authErr } = await admin.auth.getUser(token);
    if (authErr || !caller.user) return json({ error: "Not signed in" }, 401);
    const { data: profile } = await admin.from("profiles").select("role,active").eq("id", caller.user.id).single();
    if (!profile || profile.role !== "admin" || !profile.active) return json({ error: "Admins only" }, 403);

    const p = await req.json();
    const username = String(p.username || "").trim().toLowerCase();
    if (!/^[a-z0-9_.-]+$/.test(username)) return json({ error: "Invalid username" }, 400);
    if (!["admin", "teacher", "student", "parent"].includes(p.role)) return json({ error: "Invalid role" }, 400);
    if (!p.password || String(p.password).length < 8) return json({ error: "Password must be at least 8 characters" }, 400);
    if (!p.full_name) return json({ error: "Full name is required" }, 400);

    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email: `${username}@${USERNAME_DOMAIN}`,
      password: String(p.password),
      email_confirm: true,
      user_metadata: { username, role: p.role, full_name: p.full_name },
    });
    if (createErr) return json({ error: createErr.message }, 400);

    const userId = created.user.id;
    const { error: profErr } = await admin.from("profiles").insert({
      id: userId, username, role: p.role, full_name: p.full_name, active: true,
    });
    if (profErr) {
      await admin.auth.admin.deleteUser(userId);
      return json({ error: profErr.message }, 400);
    }

    if (p.role === "student") {
      const age = Number(p.age) || null;
      const grp = age ? ageGroupOf(age) : null;
      const { data: student, error: stuErr } = await admin.from("students").insert({
        profile_id: userId, full_name: p.full_name, age, age_group: grp,
        country: p.country || null, course: p.course || null,
        teacher_id: p.teacher_id || null, parent_id: p.parent_id || null,
      }).select().single();
      if (stuErr) return json({ error: stuErr.message }, 400);
      if (grp) await admin.rpc("seed_curriculum", { sid: student.id, grp });
    }
    return json({ ok: true, username, role: p.role });
  } catch (e) {
    return json({ error: String(e?.message || e) }, 500);
  }
});
