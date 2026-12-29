const WA="https://wa.me/917761921786?text=Hi%20Ideovent%2C%20I%20want%20a%20free%20website%20sample";
export default function Hero(){return(<section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
<div aria-hidden className="absolute right-0 top-0 hidden h-full w-[47%] bg-[#081738] lg:block" style={{borderRadius:"0 0 0 55% / 0 0 0 18%"}}/>
<div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-12 sm:px-8 lg:grid-cols-2 lg:pb-16">
<div>
<span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-[#081738]"><span className="h-2 w-2 rounded-full bg-green-500"/>Free sample first · Saket, New Delhi</span>
<h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-[#081738] sm:text-6xl lg:text-7xl">Websites that bring <span className="text-blue-600">customers</span></h1>
<p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">A fast, mobile-first website for your business, with WhatsApp enquiries built in. See a free sample of your website before you pay.</p>
<div className="mt-7 flex flex-wrap items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(8,23,56,.10)]">
<div><p className="text-4xl font-extrabold text-[#081738]">₹899<span className="text-base font-semibold text-slate-500">/month</span></p><p className="mt-1 text-sm font-medium text-slate-500">+ ₹2,999 setup · 12-month plan</p></div>
<ul className="space-y-1.5 text-sm font-medium text-slate-700"><li>✓ Mobile-first design</li><li>✓ WhatsApp enquiries</li><li>✓ Hosting &amp; updates</li></ul></div>
<div className="mt-7 flex flex-col gap-3 sm:flex-row"><a href="/contact" className="rounded-xl bg-[#081738] px-7 py-4 text-center font-semibold text-white shadow-lg">Start Your Website →</a><a href={WA} target="_blank" rel="noreferrer" className="rounded-xl bg-[#22c55e] px-7 py-4 text-center font-semibold text-white shadow-lg">Chat on WhatsApp</a></div>
<p className="mt-4 text-sm text-slate-500">Free sample first · Saket, New Delhi · +91 77619 21786</p></div>
<div className="relative mx-auto h-[520px] w-full max-w-xl lg:h-[560px]">
<div className="absolute left-0 top-6 w-[78%] rounded-2xl bg-white p-2 shadow-2xl"><div className="flex items-center gap-1.5 px-2 py-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-400"/><span className="h-2.5 w-2.5 rounded-full bg-green-500"/><span className="ml-3 flex-1 rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-500">sample website</span></div><img src="/home/sample-d1-family-dental.webp" alt="Dental clinic sample website" fetchPriority="high" className="h-64 w-full rounded-xl object-cover object-top sm:h-72"/></div>
<div className="absolute bottom-10 left-0 w-[62%] rounded-2xl bg-white p-2 shadow-2xl"><div className="flex gap-1.5 px-2 py-1.5"><span className="h-2 w-2 rounded-full bg-red-400"/><span className="h-2 w-2 rounded-full bg-amber-400"/><span className="h-2 w-2 rounded-full bg-green-500"/></div><img src="/home/sample-s3-play-school.webp" alt="Play school sample website" loading="lazy" className="h-44 w-full rounded-xl object-cover object-top sm:h-52"/></div>
<div className="absolute bottom-0 right-1 w-32 rounded-[2rem] border-[7px] border-slate-900 bg-white shadow-2xl sm:w-36"><img src="/home/sample-c3-science-coaching.webp" alt="Coaching sample website on mobile" loading="lazy" className="h-60 w-full rounded-[1.6rem] object-cover object-top sm:h-72"/></div>
<div className="absolute right-2 top-0 rounded-2xl bg-white px-4 py-3 shadow-xl"><p className="flex items-center gap-2 text-sm font-bold text-[#081738]"><span className="h-2.5 w-2.5 rounded-full bg-green-500"/>Website Live</p><p className="text-xs text-slate-500">Sample website</p></div>
<div className="absolute bottom-2 left-2 rounded-2xl bg-white px-4 py-3 shadow-xl"><p className="text-sm font-bold text-[#081738]">WhatsApp enquiry</p><p className="text-xs text-slate-500">Free sample first</p></div>
</div></div>
<div className="relative border-t border-slate-200 bg-white"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:px-8 lg:grid-cols-4">
{["🚀 Launch fast|Sample first, then go live","📱 Mobile-first|Made for phone visitors","🔍 SEO-ready|Clean pages Google can read","💬 Support|Help on WhatsApp"].map((s)=>{const[a,b]=s.split("|");return(<div key={a}><p className="font-bold text-[#081738]">{a}</p><p className="mt-1 text-sm text-slate-500">{b}</p></div>)})}
</div></div></section>)}
