import Link from "next/link";
import Navbar from "../../../components/Navbar";
import { createClient } from "../../../lib/supabase/server";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

export default async function SharedProfilePage({ params }: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
  const supabase = await createClient();
  const { data: profile } = valid
    ? await supabase.from("profiles")
        .select("id, username, display_name")
        .eq("id", id)
        .eq("is_public", true)
        .maybeSingle()
    : { data: null };

  return (
    <main className="min-h-screen bg-[#121212] text-white">
      <Navbar />
      <section className="mx-auto max-w-xl px-6 py-24">
        <div className="rounded-3xl border border-[#7C3AED]/40 bg-[#18181B] p-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#A78BFA]">ViewVault Community</p>
          {profile ? (
            <>
              <div className="mt-6 text-5xl" aria-hidden="true">👤</div>
              <h1 className="mt-5 break-words text-3xl font-bold">{profile.display_name || profile.username}</h1>
              <p className="mt-2 text-zinc-400">@{profile.username}</p>
              <p className="mt-5 text-zinc-300">Profilo pubblico ViewVault</p>
              <a href={`viewvaultmobile://user/${encodeURIComponent(id)}`} className="mt-8 block rounded-full bg-[#7C3AED] px-6 py-4 font-bold">Apri nell'app ViewVault</a>
            </>
          ) : (
            <>
              <h1 className="mt-6 text-3xl font-bold">Profilo non disponibile</h1>
              <p className="mt-4 text-zinc-400">Il profilo potrebbe essere privato, non esistere o richiedere l'accesso a ViewVault.</p>
            </>
          )}
          <Link href="/community" className="mt-4 block rounded-full border border-zinc-700 px-6 py-4 font-bold">Vai alla community</Link>
          <a href="https://play.google.com/store/apps/details?id=it.viewvault.app" className="mt-5 inline-block text-sm text-[#C4B5FD]">Scarica ViewVault per Android</a>
        </div>
      </section>
    </main>
  );
}
