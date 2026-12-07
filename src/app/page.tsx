import { BookOpen, Headphones, Sparkles } from "lucide-react";

const tiles = [
  { icon: BookOpen, label: "今日一句", value: "早！你食飽吂？", hint: "早安！你吃飽了嗎？" },
  { icon: Headphones, label: "聽一段", value: "辦公室早安寒暄", hint: "四縣腔・約 2 分鐘" },
];

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 pb-12 pt-8 sm:px-8 sm:pt-12">
      <header className="flex items-center justify-between gap-4">
        <a className="text-xl font-bold tracking-wide text-forest" href="/">Hakka-Spark <span className="text-ink">客語微光</span></a>
        <span className="rounded-full bg-white px-4 py-2 text-base font-semibold text-forest shadow-sm">四縣腔 ▾</span>
      </header>
      <section className="mt-10 rounded-3xl bg-forest p-6 text-white shadow-sm sm:p-9">
        <p className="text-base font-semibold text-emerald-100">星期一・臺中</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">朝晨好，雅雯！</h1>
        <p className="mt-2 text-lg text-emerald-50">每天 5 分鐘，學一句用得上的客語。</p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-semibold"><Sparkles size={20} /> 連續學習 5 天</div>
      </section>
      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {tiles.map(({ icon: Icon, label, value, hint }) => (
          <article key={label} className="rounded-2xl border border-emerald-950/5 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-base font-bold text-forest"><Icon size={21} />{label}</div>
            <h2 className="mt-4 text-2xl font-bold">{value}</h2>
            <p className="mt-1 text-base text-slate-600">{hint}</p>
          </article>
        ))}
      </section>
      <a className="mt-6 flex w-full items-center justify-center rounded-2xl bg-sun px-6 py-4 text-lg font-bold text-ink shadow-sm" href="/api/lessons">開始今天的 5 分鐘</a>
      <nav className="mt-8 grid grid-cols-3 gap-3 text-center text-base font-semibold text-slate-600" aria-label="主要導覽">
        <a className="rounded-xl bg-white px-2 py-3 text-forest" href="/">今日學習</a><a className="rounded-xl bg-white px-2 py-3" href="/api/lessons">客語辭典</a><a className="rounded-xl bg-white px-2 py-3" href="/api/lessons">學習社群</a>
      </nav>
    </main>
  );
}
