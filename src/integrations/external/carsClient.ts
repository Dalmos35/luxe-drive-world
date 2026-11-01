import { createClient } from "@supabase/supabase-js";

// Vanjski projekt korisnika s tablicom "cars". Anon ključ je javni (publishable) ključ.
const CARS_URL = "https://rhkurihyspofdoqdlooe.supabase.co";
const CARS_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJoa3VyaWh5c3BvZmRvcWRsb29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1NjAxODQsImV4cCI6MjEwOTEzNjE4NH0._LXiWdZfLC2N2u3x0B30VUR7JfU5t5a_43GSGahpssA";

export const carsDb = createClient(CARS_URL, CARS_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, storageKey: "navimotion-cars-db" },
});
