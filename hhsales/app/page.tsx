import Chat from "@/components/Chat";

export default function Page() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-10">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">Baie‑Ste‑Anne Home Hardware — 24/7 Chat</h1>
          <p className="text-sm text-neutral-600">Ask anything about materials, deck bundles, or delivery. / Posez vos questions en français aussi.</p>
        </header>
        <Chat />
      </div>
    </main>
  );
}