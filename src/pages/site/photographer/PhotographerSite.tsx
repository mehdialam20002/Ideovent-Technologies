import { useEffect, useMemo, useState } from "react";
import type { DemoSite } from "@/lib/cms/types";
import { dateCheckWhatsAppUrl } from "@/lib/demo/templates/photographer";
import { FOREVER_STUDIO } from "@/lib/demo/templates/photographer/foreverStudio";
import type { PhotographerDemo, PortfolioCategory } from "@/lib/demo/templates/photographer/types";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600;700&display=swap');
.fs{--ivory:#FAF6EF;--cream:#FDF5ED;--maroon:#5C1A24;--gold:#B08D4C;--green:#1FA855;--night:#0F1015;--ink:#232323;background:var(--ivory);color:var(--ink);font-family:Inter,sans-serif;font-size:16px;line-height:1.6}
.fs *{box-sizing:border-box}.fs a{color:inherit}
.fs-ribbon{background:var(--maroon);color:var(--ivory);text-align:center;padding:9px 16px;font-size:13px;letter-spacing:.04em}
.fs-nav{position:sticky;top:0;z-index:30;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px clamp(16px,4vw,44px);background:rgba(250,246,239,.94);backdrop-filter:blur(10px);border-bottom:1px solid #e7dcc8}
.fs-logo{font-family:'Cormorant Garamond',serif;font-size:30px;font-weight:700;line-height:1}.fs-logo small{display:block;font-family:Inter,sans-serif;font-size:10px;letter-spacing:.42em;color:var(--gold);margin-top:3px}
.fs-links{display:flex;gap:22px;align-items:center;font-size:14px;font-weight:600}.fs-links a{text-decoration:none}
.fs-pill{background:var(--green);color:#fff!important;padding:11px 20px;border-radius:999px;box-shadow:0 8px 22px rgba(31,168,85,.3)}
.fs-hero{min-height:92svh;display:flex;align-items:center;color:#fff;background-size:cover;background-position:center;position:relative}
.fs-hero-in{max-width:1180px;width:100%;margin:0 auto;padding:90px clamp(20px,5vw,56px);animation:fsUp .9s ease both}
.fs-eyebrow{letter-spacing:.38em;font-size:12px;font-weight:700;color:var(--gold);text-transform:uppercase}
.fs h1{font-family:'Cormorant Garamond',serif;font-size:clamp(54px,9vw,112px);line-height:.98;margin:16px 0;font-weight:600;max-width:760px}
.fs h1 em{color:var(--gold);font-style:italic}
.fs-sub{font-size:clamp(17px,2.4vw,22px);max-width:620px;color:#f6ead9}
.fs-ctas{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
.fs-btn{display:inline-block;padding:15px 28px;border-radius:999px;font-weight:700;text-decoration:none;border:1px solid transparent}
.fs-btn-green{background:var(--green);color:#fff;animation:fsPulse 2.4s infinite}
.fs-btn-outline{border-color:#fff;color:#fff}
.fs-note{margin-top:20px;color:#f3dfc2}
.fs-stats{background:var(--maroon);color:var(--ivory);display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));text-align:center}
.fs-stats div{padding:28px 16px;border-right:1px solid rgba(255,255,255,.14)}.fs-stats b{font-family:'Cormorant Garamond',serif;font-size:40px;display:block;color:var(--gold)}
.fs-wrap{max-width:1180px;margin:0 auto;padding:84px clamp(20px,5vw,56px)}
.fs h2{font-family:'Cormorant Garamond',serif;font-size:clamp(38px,6vw,62px);line-height:1.05;margin:0 0 20px;font-weight:600}
.fs h2 em{color:var(--gold);font-style:italic}
.fs-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-top:34px}
.fs-card{background:var(--cream);border:1px solid #eadfc9;border-radius:22px;padding:28px;animation:fsUp .7s ease both}
.fs-card img{width:100%;height:220px;object-fit:cover;border-radius:16px;margin-bottom:18px}
.fs-card h3{font-family:'Cormorant Garamond',serif;font-size:30px;margin:0 0 8px}
.fs-night{background:var(--night);color:var(--ivory)}
.fs-filters{display:flex;gap:10px;flex-wrap:wrap;margin:26px 0}
.fs-filters button{padding:10px 18px;border-radius:999px;border:1px solid var(--gold);background:transparent;color:var(--ivory);cursor:pointer;font-weight:600;text-transform:capitalize}
.fs-filters button.on{background:var(--gold);color:var(--night)}
.fs-masonry{columns:3 260px;column-gap:16px}
.fs-masonry button{padding:0;border:0;background:none;cursor:pointer;width:100%;margin:0 0 16px;break-inside:avoid;overflow:hidden;border-radius:18px}
.fs-masonry img{width:100%;display:block;border-radius:18px;transition:transform .6s ease}.fs-masonry button:hover img{transform:scale(1.05)}
.fs-light{position:fixed;inset:0;z-index:60;background:rgba(15,16,21,.97);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:22px}
.fs-light img{max-width:94vw;max-height:80vh;border-radius:18px;animation:fsZoom .35s ease both}
.fs-light button{padding:11px 20px;border-radius:999px;border:1px solid var(--gold);background:transparent;color:#fff;cursor:pointer;font-weight:600}
.fs-reels{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;margin-top:34px}
.fs-reel{aspect-ratio:9/16;border-radius:24px;background:linear-gradient(160deg,var(--maroon),var(--night));color:#fff;padding:26px;display:flex;flex-direction:column;justify-content:flex-end;text-decoration:none;position:relative;overflow:hidden}
.fs-reel:before{content:'▶';position:absolute;inset:0;display:grid;place-items:center;font-size:54px;color:var(--gold)}
.fs-timeline{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:18px;margin-top:34px}
.fs-step{border-top:2px solid var(--gold);padding-top:18px}.fs-step b{font-family:'Cormorant Garamond',serif;font-size:28px}
.fs-packages{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;margin-top:36px;align-items:stretch}
.fs-pack{background:#fff;border:1px solid #eadfc9;border-radius:26px;padding:32px;display:flex;flex-direction:column}
.fs-pack.hot{background:var(--maroon);color:var(--ivory);transform:translateY(-10px);box-shadow:0 28px 60px rgba(92,26,36,.28)}
.fs-badge{align-self:flex-start;background:var(--gold);color:var(--night);font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:6px 12px;border-radius:999px}
.fs-price{font-family:'Cormorant Garamond',serif;font-size:48px;font-weight:700;margin:12px 0}
.fs-pack ul{padding-left:20px;flex:1}
.fs details{background:var(--cream);border:1px solid #eadfc9;border-radius:18px;padding:20px 24px;margin-bottom:14px}
.fs summary{font-weight:700;cursor:pointer}
.fs-form{display:grid;gap:16px;max-width:600px}.fs-form label{font-weight:600}
.fs-form input,.fs-form select{display:block;width:100%;margin-top:7px;padding:15px;border-radius:14px;border:1px solid #d9c9a8;font:inherit;background:#fff}
.fs-footer{background:var(--night);color:var(--ivory);text-align:center;padding:64px 20px 120px}
.fs-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;gap:12px;padding:12px;background:rgba(250,246,239,.96);box-shadow:0 -10px 30px rgba(0,0,0,.16)}
.fs-bar a{flex:1;text-align:center;padding:15px;border-radius:999px;font-weight:700;text-decoration:none}
@keyframes fsUp{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes fsZoom{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
@keyframes fsPulse{0%,100%{box-shadow:0 0 0 0 rgba(31,168,85,.45)}50%{box-shadow:0 0 0 12px rgba(31,168,85,0)}}
@media(max-width:760px){.fs-links a:not(.fs-pill){display:none}.fs-pack.hot{transform:none}}
@media(prefers-reduced-motion:reduce){.fs *{animation:none!important;transition:none!important}}
`;

export default function PhotographerSite({ site, demo }: { site?: DemoSite; demo?: PhotographerDemo }) {
  const d = demo ?? site?.photographer ?? FOREVER_STUDIO;
  const [filter, setFilter] = useState<"all" | PortfolioCategory>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", date: "", city: "", packageName: d.packages[1]?.name ?? d.packages[0]?.name ?? "" });
  const photos = useMemo(() => d.portfolio.photos.filter((p) => filter === "all" || p.category === filter), [d, filter]);
  const reels = [d.reels.featured, ...d.reels.items].filter(Boolean);
  const timeline = d.timeline.length >= 5 ? d.timeline : [...d.timeline, { label: "First look", body: "A quiet moment for the two of you before the celebrations begin." }].slice(0, 5);
  const wa = dateCheckWhatsAppUrl(d, form);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((lightbox + 1) % photos.length);
      if (e.key === "ArrowLeft") setLightbox((lightbox - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, photos.length]);
  return (
    <div className="fs">
      <style>{CSS}</style>
      <div className="fs-ribbon">Free sample homepage by Ideovent for Forever Studio by Rahil — real packages &amp; WhatsApp added.</div>
      <header className="fs-nav">
        <div className="fs-logo">Forever Studio<small>BY RAHIL</small></div>
        <nav className="fs-links"><a href="#portfolio">Portfolio</a><a href="#films">Films</a><a href="#packages">Packages</a><a href="#faq">FAQ</a><a className="fs-pill" href="#date-check">Check your date</a></nav>
      </header>
      <section className="fs-hero" style={{ backgroundImage: d.hero.photo ? `linear-gradient(90deg,rgba(15,16,21,.82),rgba(92,26,36,.35) 58%,rgba(15,16,21,.12)),url(${d.hero.photo.src})` : undefined }}>
        <div className="fs-hero-in">
          <p className="fs-eyebrow">Wedding Photography &amp; Films</p>
          <h1>Love, in its <em>truest frame.</em></h1>
          <p className="fs-sub">{d.hero.subline}</p>
          <div className="fs-ctas"><a className="fs-btn fs-btn-green" href="#date-check">Check your date</a><a className="fs-btn fs-btn-outline" href="#films">Watch the films</a></div>
          {d.hero.bookingNote && <p className="fs-note">{d.hero.bookingNote}</p>}
        </div>
      </section>
      <section className="fs-stats">
        <div><b>5</b>packages</div><div><b>2 days</b>grand coverage</div><div><b>6–8 wks</b>delivery</div><div><b>Nov–Feb</b>now booking</div>
      </section>
      <section className="fs-wrap">
        <p className="fs-eyebrow">About</p><h2>{d.about.heading}</h2><p style={{ maxWidth: 760 }}>{d.about.body}</p>
        <p><strong>Destinations:</strong> {d.destinations.join(" · ")}</p>
        <div className="fs-cards">{d.stories.map((s) => <article className="fs-card" key={s.title}>{s.cover && <img src={s.cover.src} alt={s.cover.alt} loading="lazy" />}<h3>{s.title}{s.city ? ` — ${s.city}` : ""}</h3><p>{s.summary}</p></article>)}</div>
      </section>
      <section id="portfolio" className="fs-night"><div className="fs-wrap">
        <p className="fs-eyebrow">Portfolio</p><h2>Frames that <em>feel like the day.</em></h2>
        <div className="fs-filters">{(["all", ...d.portfolio.filters] as const).map((f) => <button key={f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{f.replace("-", " & ")}</button>)}</div>
        <div className="fs-masonry">{photos.map((p, i) => <button key={p.src + i} onClick={() => setLightbox(i)}><img src={p.src} alt={p.alt} loading="lazy" /></button>)}</div>
        <p style={{ color: "#B08D4C" }}>{d.portfolio.sampleNote}</p>
      </div></section>
      {lightbox !== null && photos[lightbox] && <div className="fs-light" role="dialog" aria-modal="true"><img src={photos[lightbox].src} alt={photos[lightbox].alt} /><div>{lightbox + 1} / {photos.length} — {photos[lightbox].alt}</div><div style={{ display: "flex", gap: 12 }}><button onClick={() => setLightbox((lightbox - 1 + photos.length) % photos.length)}>← Prev</button><button onClick={() => setLightbox(null)}>Close</button><button onClick={() => setLightbox((lightbox + 1) % photos.length)}>Next →</button></div></div>}
      <section id="films" style={{ background: "#FDF5ED" }}><div className="fs-wrap">
        <p className="fs-eyebrow">Films</p><h2>Reels &amp; <em>highlight films</em></h2><p>{d.reels.behaviour}</p>
        <div className="fs-reels">{reels.map((r) => r && <a className="fs-reel" key={r.title} href={r.src} target="_blank" rel="noreferrer"><span>{r.title}</span><strong>Watch on Instagram →</strong></a>)}</div>
      </div></section>
      <section className="fs-wrap"><p className="fs-eyebrow">Timeline</p><h2>How the day <em>unfolds</em></h2><div className="fs-timeline">{timeline.map((t, i) => <div className="fs-step" key={t.label}><b>0{i + 1}. {t.label}</b><p>{t.body}</p></div>)}</div></section>
      <section id="packages" style={{ background: "#FDF5ED" }}><div className="fs-wrap">
        <p className="fs-eyebrow">Packages</p><h2>Clear prices, <em>no surprises</em></h2>
        <div className="fs-packages">{d.packages.map((p) => { const hot = p.name === "Signature"; return <article className={`fs-pack${hot ? " hot" : ""}`} key={p.name}>{hot && <span className="fs-badge">Most booked</span>}<h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 34, margin: "10px 0 0" }}>{p.name}</h3>{p.price && <div className="fs-price">{p.price}</div>}<p>{p.coverage}</p><p><strong>Team:</strong> {p.team.join(", ")}</p><ul>{p.deliverables.map((x) => <li key={x}>{x}</li>)}</ul><a className="fs-btn fs-btn-green" href="#date-check" style={{ textAlign: "center" }}>Check your date</a></article>; })}</div>
        <ul>{d.terms.map((t) => <li key={t}>{t}</li>)}</ul>
      </div></section>
      <section className="fs-wrap"><p className="fs-eyebrow">Process</p><h2>Why couples <em>book early</em></h2><div className="fs-cards">{d.process.map((s) => <article className="fs-card" key={s.label}><h3>{s.label}</h3><p>{s.body}</p></article>)}</div></section>
      <section id="faq" className="fs-wrap" style={{ paddingTop: 0 }}><p className="fs-eyebrow">FAQ</p><h2>Questions, <em>answered</em></h2>{d.faq.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</section>
      <section id="date-check" style={{ background: "#5C1A24", color: "#FAF6EF" }}><div className="fs-wrap">
        <p className="fs-eyebrow">Date check</p><h2>Is your date <em>still free?</em></h2>
        <form className="fs-form" onSubmit={(e) => e.preventDefault()}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Wedding date<input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
          <label>City<input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label>
          <label>Package<select value={form.packageName} onChange={(e) => setForm({ ...form, packageName: e.target.value })}>{d.packages.map((p) => <option key={p.name} value={p.name}>{p.name}{p.price ? ` — ${p.price}` : ""}</option>)}</select></label>
          {wa && <a className="fs-btn fs-btn-green" href={wa} target="_blank" rel="noreferrer" style={{ textAlign: "center" }}>Send date check on WhatsApp</a>}
        </form>
      </div></section>
      <footer className="fs-footer"><div className="fs-logo">Forever Studio<small>BY RAHIL</small></div><p>{d.tagline}{d.instagramHandle ? ` · @${d.instagramHandle}` : ""}</p><p style={{ color: "#B08D4C" }}>Free sample homepage by Ideovent — sample photos, real packages &amp; WhatsApp.</p></footer>
      {d.whatsapp && <div className="fs-bar"><a href={`tel:+${d.whatsapp}`} style={{ background: "#0F1015", color: "#FAF6EF" }}>Call</a><a href="#date-check" style={{ background: "#1FA855", color: "#fff" }}>Check your date</a></div>}
    </div>
  );
}
