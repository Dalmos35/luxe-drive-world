# AGENTS
- Admin roles live in public.user_roles; has_role executable only by service_role, so admin checks happen in edge functions — prevents privilege escalation.
- AI blog drafts via edge function blog-draft (Lovable AI Gateway, Responses API) — key stays server-side; drafts are copied manually into static blog array.
- Buyback (otkup) form submissions go through edge function otkup-request into public.otkup_requests (service-role only) — no public read access to leads.
