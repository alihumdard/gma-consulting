import { getDictionary } from "./dictionaries";

// Placeholder until the Home page is built from mockup 01.
export default async function HomePage() {
  const dict = await getDictionary();
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink text-white">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-widest text-gold">GMA CONSULTING</p>
        <h1 className="mt-3 font-serif text-5xl font-bold">{dict.nav.home}</h1>
      </div>
    </main>
  );
}
