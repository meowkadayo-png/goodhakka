"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, BookOpen, Check, ChevronRight, Headphones, Search, Sparkles } from "lucide-react";

type Tab = "today" | "dictionary" | "community";
type Lesson = { title: string; category: string; hakka: string; mandarin: string; sixian: string; dapu: string };

const lessons: Lesson[] = [
  { title: "辦公室早安寒暄", category: "職場", hakka: "早！你食飽吂？今晡日愛開會無？", mandarin: "早安！你吃飽了嗎？今天要開會嗎？", sixian: "zoˋ! ngiˇ siidˋ bauˋ mangˇ? gimˊ buˊ ngidˋ oiˋ koiˊ fi voiˇ?", dapu: "zhoˋ! ngiˇ shidˋ bauˋ mangˇ? gimˊ buˊ ngidˋ oiˋ koiˊ fiˇ voiˇ?" },
  { title: "午休買便當", category: "職場", hakka: "你愛食麼个？𠊎去買便當，順續幫你買一份。", mandarin: "你想吃什麼？我去買便當，順便幫你買一份。", sixian: "ngiˇ oiˋ siidˋ maˇ geˊ? ngaiˇ hiˋ maiˊ pien tongˊ", dapu: "ngiˇ oiˋ shidˋ maˇ geˊ? ngaiˇ hiˋ maiˊ pienˇ dongˊ" },
  { title: "下班前確認進度", category: "職場", hakka: "這份資料今晡日做得整理好無？", mandarin: "這份資料今天可以整理好嗎？", sixian: "liaˋ funˊ ziˊ liauˇ gimˊ buˊ ngidˋ zoˋ dedˋ chingˇ liˋ hoˋ moˇ?", dapu: "liaˋ funˊ ziiˇ liauˇ gimˊ buˊ ngidˋ zoˋ dedˋ chinˇ liˋ hoˋ moˇ?" },
  { title: "市場買菜問價", category: "生活", hakka: "頭家，這兜青菜仰般賣？", mandarin: "老闆，這些青菜怎麼賣？", sixian: "teuˇ gaˊ, liaˋ deuˊ qiangˊ coiˋ ngiongˋ banˊ maiˋ?", dapu: "teuˇ gaˊ, liaˋ deuˊ ciangˊ coiˋ ngiongˋ banˊ maiˋ?" },
  { title: "搭高鐵去臺北出差", category: "生活", hakka: "𠊎愛坐高鐵去臺北開會。", mandarin: "我要搭高鐵去臺北開會。", sixian: "ngaiˇ oiˋ coˊ goˊ tiedˋ hiˋ toiˇ bedˋ koiˊ fi", dapu: "ngaiˇ oiˋ coˊ goˊ tiedˋ hiˋ toiˇ bedˋ koiˊ fiˇ" },
];

const words = [
  { mandarin: "加班", hakka: "加班", sixian: "gaˊ banˊ", dapu: "gaˊ banˊ", example: "今晡日愛加班，會較晏轉屋家。" },
  { mandarin: "股票", hakka: "股票", sixian: "guˊ piauˋ", dapu: "guˊ piauˋ", example: "佢逐日食晝時節都會看股票。" },
  { mandarin: "高鐵", hakka: "高鐵", sixian: "goˊ tiedˋ", dapu: "goˊ tiedˋ", example: "坐高鐵去臺北，兩點鐘就到吔。" },
  { mandarin: "便當", hakka: "便當", sixian: "pien tongˊ", dapu: "pienˇ dongˊ", example: "𠊎在公司附近買一個便當。" },
  { mandarin: "市場", hakka: "市場", sixian: "shiˇ chongˇ", dapu: "shiˇ chongˇ", example: "阿姆朝晨去市場買菜。" },
];

const posts = [
  "今晡日學會講「早安」，明朝來公司試講看！",
  "午休用客語問同事愛食麼个，講著就有趣。",
  "逐日學一條，連續五日打卡成功！",
  "市場買菜試講客語，頭家聽著笑咪咪。",
  "坐高鐵出差路項，來複習一擺拼音。",
];

export default function HomeClient() {
  const [tab, setTab] = useState<Tab>("today");
  const [dialect, setDialect] = useState<"SIXIAN" | "DAPU">("SIXIAN");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [search, setSearch] = useState("");
  const filteredWords = useMemo(() => words.filter((word) => `${word.mandarin}${word.hakka}`.includes(search.trim())), [search]);

  const openLesson = (item: Lesson) => setLesson(item);
  const changeTab = (next: Tab) => { setLesson(null); setTab(next); };

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 pb-10 pt-7 sm:px-8 sm:pt-10">
      <header className="flex items-center justify-between gap-3">
        <a className="text-xl font-bold tracking-wide text-forest" href="/">Hakka-Spark <span className="text-ink">客語微光</span></a>
        <button type="button" onClick={() => setDialect(dialect === "SIXIAN" ? "DAPU" : "SIXIAN")} aria-label="切換客語腔調" className="rounded-full bg-white px-4 py-2 text-base font-semibold text-forest shadow-sm">
          {dialect === "SIXIAN" ? "四縣腔" : "大埔腔"}　↻
        </button>
      </header>

      {lesson ? (
        <section className="mt-8">
          <button type="button" onClick={() => setLesson(null)} className="mb-5 inline-flex items-center gap-2 font-semibold text-forest"><ArrowLeft size={20} />返回課程列表</button>
          <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
            <p className="font-semibold text-forest">{lesson.category}・每日一句</p>
            <h1 className="mt-2 text-3xl font-bold">{lesson.title}</h1>
            <div className="mt-7 rounded-2xl bg-mist p-5">
              <p className="text-sm font-semibold text-slate-600">客語</p>
              <p className="mt-2 text-2xl font-bold leading-relaxed">{lesson.hakka}</p>
              <p className="mt-4 text-base text-slate-600">{lesson.mandarin}</p>
              <p className="mt-3 text-base text-forest">{dialect === "SIXIAN" ? lesson.sixian : lesson.dapu}</p>
            </div>
            <p className="mt-4 text-sm text-slate-500">音檔尚未上架；目前可先閱讀句子與拼音。</p>
            <button type="button" onClick={() => setLesson(null)} className="mt-6 w-full rounded-2xl bg-sun px-5 py-4 font-bold">看完了，回到課程</button>
          </article>
        </section>
      ) : tab === "today" ? (
        <>
          <section className="mt-8 rounded-3xl bg-forest p-6 text-white shadow-sm sm:p-9">
            <p className="font-semibold text-emerald-100">臺中・每日 5 分鐘</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">朝晨好！</h1>
            <p className="mt-2 text-lg text-emerald-50">每天學一句，讓客語自然走進生活。</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-semibold"><Sparkles size={20} /> 今日學習計畫</div>
          </section>
          <section className="mt-7 rounded-2xl border border-emerald-950/5 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-forest"><BookOpen size={21} />今日一句</div>
            <p className="mt-3 text-2xl font-bold">早！你食飽吂？</p>
            <p className="mt-1 text-slate-600">早安！你吃飽了嗎？</p>
            <button type="button" onClick={() => openLesson(lessons[0])} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-sun px-5 py-3 font-bold">開始今天的 5 分鐘 <ChevronRight size={20} /></button>
          </section>
          <section className="mt-7">
            <div className="mb-3 flex items-center justify-between"><h2 className="text-xl font-bold">更多生活課程</h2><Headphones size={21} className="text-forest" /></div>
            <div className="grid gap-3 sm:grid-cols-2">{lessons.slice(1).map((item) => <button type="button" key={item.title} onClick={() => openLesson(item)} className="flex min-h-16 items-center justify-between rounded-2xl bg-white p-4 text-left shadow-sm"><span><span className="block text-sm text-slate-500">{item.category}</span><span className="font-bold">{item.title}</span></span><ChevronRight size={20} className="shrink-0 text-forest" /></button>)}</div>
          </section>
        </>
      ) : tab === "dictionary" ? (
        <section className="mt-8">
          <h1 className="text-3xl font-bold">客語辭典</h1>
          <p className="mt-2 text-slate-600">搜尋生活與工作常用詞。</p>
          <label className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"><Search size={21} className="text-slate-500" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜尋：加班、高鐵……" className="w-full bg-transparent text-lg outline-none" /></label>
          <div className="mt-4 grid gap-3">{filteredWords.map((word) => <article key={word.mandarin} className="rounded-2xl bg-white p-5 shadow-sm"><h2 className="text-xl font-bold">{word.mandarin} <span className="text-base font-normal text-slate-500">{word.hakka}</span></h2><p className="mt-2 font-semibold text-forest">{dialect === "SIXIAN" ? `四縣腔：${word.sixian}` : `大埔腔：${word.dapu}`}</p><p className="mt-2 text-slate-600">例句：{word.example}</p></article>)}{filteredWords.length === 0 && <p className="rounded-xl bg-white p-5 text-slate-600">找不到這個詞，試試「加班」或「高鐵」。</p>}</div>
        </section>
      ) : (
        <section className="mt-8">
          <h1 className="text-3xl font-bold">學習社群</h1>
          <p className="mt-2 text-slate-600">看看大家今天學了什麼。</p>
          <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-forest">目前顯示示範貼文；登入與發文功能尚未開放。</div>
          <div className="mt-4 grid gap-3">{posts.map((post, index) => <article key={post} className="rounded-2xl bg-white p-5 shadow-sm"><p>{post}</p><p className="mt-3 text-sm font-semibold text-forest">客語學習者・連續學習 {index + 1} 天</p></article>)}</div>
        </section>
      )}

      <nav className="sticky bottom-3 mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white/95 p-2 text-center text-base font-semibold shadow-lg backdrop-blur" aria-label="主要導覽">
        <button type="button" onClick={() => changeTab("today")} aria-current={tab === "today" ? "page" : undefined} className={`rounded-xl px-2 py-3 ${tab === "today" ? "bg-forest text-white" : "text-slate-600"}`}>今日學習</button>
        <button type="button" onClick={() => changeTab("dictionary")} aria-current={tab === "dictionary" ? "page" : undefined} className={`rounded-xl px-2 py-3 ${tab === "dictionary" ? "bg-forest text-white" : "text-slate-600"}`}>客語辭典</button>
        <button type="button" onClick={() => changeTab("community")} aria-current={tab === "community" ? "page" : undefined} className={`rounded-xl px-2 py-3 ${tab === "community" ? "bg-forest text-white" : "text-slate-600"}`}>學習社群</button>
      </nav>
    </main>
  );
}
