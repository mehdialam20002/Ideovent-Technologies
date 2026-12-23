import { useMemo, useRef, useState } from "react";
import type { DemoSite } from "@/lib/cms/types";
import { dateCheckWhatsAppUrl } from "@/lib/demo/templates/photographer";
import { FOREVER_STUDIO } from "@/lib/demo/templates/photographer/foreverStudio";
import type { PhotographerDemo, PortfolioCategory } from "@/lib/demo/templates/photographer/types";

const C = { ivory: "#FAF6EF", cream: "#FDF5ED", maroon: "#5C1A24", gold: "#B08D4C", night: "#0F1015", ink: "#232323" };
const serif = "'Cormorant Garamond','Playfair Display',serif";
const sans = "'Inter',sans-serif";
const wrap = { maxWidth: 1120, margin: "0 auto", padding: "64px 20px" } as const;
const h2 = { fontFamily: serif, fontSize: "clamp(30px,5vw,46px)", margin: "0 0 18px", fontWeight: 600 } as const;
const btn = { display: "inline-block", padding: "13px 22px", borderRadius: 999, background: C.maroon, color: C.ivory, textDecoration: "none", fontWeight: 600 } as const;

export default function PhotographerSite({ site, demo }: { site?: DemoSite; demo?: PhotographerDemo }) {
  const d = demo ?? site?.photographer ?? FOREVER_STUDIO;
  const [filter, setFilter] = useState<"all" | PortfolioCategory>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [form, setForm] = useState({ name: "", date: "", city: "", packageName: d.packages[0]?.name ?? "" });
  const videoRef = useRef<HTMLVideoElement>(null);
  const photos = useMemo(() => d.portfolio.photos.filter((p) => filter === "all" || p.category === filter), [d, filter]);
  const wa = dateCheckWhatsAppUrl(d, form);
  const reel = d.reels.featured ?? d.reels.items[0];
  const togglePlay = () => { const v = videoRef.current; if (!v) { setPlaying(!playing); return; } if (v.paused) { void v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); } };
  return (
    <div style={{ background: C.ivory, color: C.ink, fontFamily: sans, fontSize: 16, lineHeight: 1.6 }}>
      <div style={{ background: C.maroon, color: C.ivory, textAlign: "center", padding: "8px 16px", fontSize: 13, letterSpacing: 1 }}>Sample by Ideovent</div>
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: C.ivory, borderBottom: `1px solid ${C.gold}`, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px" }}>
        <strong style={{ fontFamily: serif, fontSize: 24 }}>{d.studioName}</strong>
        <nav style={{ display: "flex", gap: 18, alignItems: "center" }}><a href="#packages" style={{ color: C.maroon }}>Packages</a><a href="#date-check" style={btn}>Check your date</a></nav>
      </header>
      <section style={{ minHeight: "82vh", display: "flex", alignItems: "flex-end", background: d.hero.photo ? `linear-gradient(rgba(15,16,21,.25),rgba(92,26,36,.78)),url(${d.hero.photo.src}) center/cover` : C.night, color: C.ivory }}>
        <div style={{ ...wrap, width: "100%" }}>
          <p style={{ letterSpacing: 3, textTransform: "uppercase", color: C.gold }}>{d.tagline}</p>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(42px,8vw,84px)", lineHeight: 1.05, margin: "10px 0" }}>{d.hero.headline}</h1>
          <p style={{ maxWidth: 640, fontSize: 19 }}>{d.hero.subline}</p>
          {d.hero.bookingNote && <p style={{ color: C.cream }}>{d.hero.bookingNote}</p>}
          <p style={{ display: "flex", gap: 12, flexWrap: "wrap" }}><a href="#date-check" style={{ ...btn, background: C.gold, color: C.night }}>{d.hero.ctas[0]}</a><a href="#portfolio" style={{ ...btn, background: "transparent", border: `1px solid ${C.ivory}` }}>{d.hero.ctas[1]}</a></p>
        </div>
      </section>
      <section style={wrap}>
        <h2 style={h2}>{d.about.heading}</h2><p style={{ maxWidth: 720 }}>{d.about.body}</p>
        <p><strong>Destinations:</strong> {d.destinations.join(" · ")}</p>
        {d.stories.map((s) => <article key={s.title} style={{ background: C.cream, padding: 24, borderRadius: 16, marginTop: 18 }}><h3 style={{ fontFamily: serif, fontSize: 28, margin: 0 }}>{s.title}{s.city ? ` — ${s.city}` : ""}</h3><p>{s.summary}</p></article>)}
      </section>
      <section id="portfolio" style={{ background: C.night, color: C.ivory }}><div style={wrap}>
        <h2 style={h2}>Portfolio</h2>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 22 }}>{(["all", ...d.portfolio.filters] as const).map((f) => <button key={f} onClick={() => setFilter(f)} style={{ padding: "9px 16px", borderRadius: 999, border: `1px solid ${C.gold}`, background: filter === f ? C.gold : "transparent", color: filter === f ? C.night : C.ivory, cursor: "pointer", textTransform: "capitalize" }}>{f.replace("-", " & ")}</button>)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 14 }}>{photos.map((p, i) => <button key={p.src + i} onClick={() => setLightbox(i)} style={{ padding: 0, border: 0, cursor: "pointer", background: "none" }}><img src={p.src} alt={p.alt} loading="lazy" style={{ width: "100%", height: 300, objectFit: "cover", borderRadius: 14, display: "block" }} /></button>)}</div>
        <p style={{ color: C.gold }}>{d.portfolio.sampleNote}</p>
      </div></section>
      {lightbox !== null && photos[lightbox] && (
        <div role="dialog" aria-modal="true" style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(15,16,21,.96)", color: C.ivory, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, padding: 20 }}>
          <img src={photos[lightbox].src} alt={photos[lightbox].alt} style={{ maxWidth: "92vw", maxHeight: "78vh", borderRadius: 14 }} />
          <div>{lightbox + 1} / {photos.length} — {photos[lightbox].alt}</div>
          <div style={{ display: "flex", gap: 12 }}><button onClick={() => setLightbox((lightbox - 1 + photos.length) % photos.length)}>← Prev</button><button onClick={() => setLightbox(null)}>Close</button><button onClick={() => setLightbox((lightbox + 1) % photos.length)}>Next →</button></div>
        </div>)}
      <section style={{ background: C.cream }}><div style={wrap}>
        <h2 style={h2}>Reels & films</h2>
        {reel ? <div style={{ maxWidth: 420 }}><p><a href={reel.src} target="_blank" rel="noreferrer" style={{ color: C.maroon, fontWeight: 600 }}>{reel.title}</a></p>{reel.src.endsWith(".mp4") && <video ref={videoRef} src={reel.src} poster={reel.poster} autoPlay muted={muted} loop playsInline style={{ width: "100%", aspectRatio: "9/16", objectFit: "cover", borderRadius: 18 }} />}<p style={{ display: "flex", gap: 10 }}><button onClick={togglePlay}>{playing ? "Pause" : "Play"}</button><button onClick={() => setMuted(!muted)}>{muted ? "Unmute" : "Mute"}</button></p></div> : <p>{d.reels.behaviour}</p>}
      </div></section>
      <section style={wrap}><h2 style={h2}>How the day runs</h2><div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }}>{d.timeline.map((t) => <article key={t.label} style={{ background: C.cream, padding: 22, borderRadius: 16 }}><h3 style={{ fontFamily: serif, marginTop: 0 }}>{t.label}</h3><p>{t.body}</p></article>)}</div></section>
      <section id="packages" style={{ background: C.maroon, color: C.ivory }}><div style={wrap}>
        <h2 style={h2}>Packages</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>{d.packages.map((p) => <article key={p.name} style={{ background: C.ivory, color: C.ink, padding: 24, borderRadius: 18 }}><h3 style={{ fontFamily: serif, fontSize: 28, margin: 0 }}>{p.name}</h3>{p.price && <p style={{ fontSize: 26, color: C.maroon, fontWeight: 700 }}>{p.price}</p>}<p>{p.coverage}</p><p><strong>Team:</strong> {p.team.join(", ")}</p><ul>{p.deliverables.map((x) => <li key={x}>{x}</li>)}</ul></article>)}</div>
        <ul>{d.terms.map((t) => <li key={t}>{t}</li>)}</ul>
      </div></section>
      <section style={wrap}><h2 style={h2}>Questions</h2>{d.faq.map((f) => <details key={f.question} style={{ background: C.cream, padding: "16px 20px", borderRadius: 14, marginBottom: 12 }}><summary style={{ fontWeight: 600, cursor: "pointer" }}>{f.question}</summary><p>{f.answer}</p></details>)}</section>
      <section id="date-check" style={{ background: C.cream }}><div style={wrap}>
        <h2 style={h2}>Check your date</h2>
        <form style={{ display: "grid", gap: 14, maxWidth: 560 }} onSubmit={(e) => e.preventDefault()}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ display: "block", width: "100%", padding: 13, marginTop: 6, borderRadius: 10, border: `1px solid ${C.gold}` }} /></label>
          <label>Wedding date<input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={{ display: "block", width: "100%", padding: 13, marginTop: 6, borderRadius: 10, border: `1px solid ${C.gold}` }} /></label>
          <label>City<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} style={{ display: "block", width: "100%", padding: 13, marginTop: 6, borderRadius: 10, border: `1px solid ${C.gold}` }} /></label>
          <label>Package<select value={form.packageName} onChange={(e) => setForm({ ...form, packageName: e.target.value })} style={{ display: "block", width: "100%", padding: 13, marginTop: 6, borderRadius: 10, border: `1px solid ${C.gold}` }}>{d.packages.map((p) => <option key={p.name} value={p.name}>{p.name}{p.price ? ` — ${p.price}` : ""}</option>)}</select></label>
          {wa && <a href={wa} target="_blank" rel="noreferrer" style={{ ...btn, textAlign: "center" }}>Send date check on WhatsApp</a>}
        </form>
      </div></section>
      <footer style={{ background: C.night, color: C.ivory, padding: "44px 20px 96px", textAlign: "center" }}><p style={{ fontFamily: serif, fontSize: 28 }}>{d.studioName}</p><p>{d.tagline}{d.instagramHandle ? ` · @${d.instagramHandle}` : ""}</p><p style={{ color: C.gold }}>Sample website by Ideovent</p></footer>
      {d.whatsapp && <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 30, display: "flex", gap: 10, padding: 12, background: C.ivory, boxShadow: "0 -6px 24px rgba(0,0,0,.16)" }}><a href={`tel:+${d.whatsapp}`} style={{ ...btn, flex: 1, textAlign: "center", background: C.night }}>Call</a><a href={`https://wa.me/${d.whatsapp}`} target="_blank" rel="noreferrer" style={{ ...btn, flex: 1, textAlign: "center" }}>WhatsApp</a></div>}
    </div>
  );
}
