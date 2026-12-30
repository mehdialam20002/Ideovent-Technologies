import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

/* Free fixed-reply chatbot: keyword matching only. No AI API, no backend, no cost. */
const WA_NUMBER = '917761921786';
type ChatAction = { label: string; href: string };
type Reply = { text: string; actions?: ChatAction[]; chips?: string[] };
type Intent = { keys: string[]; reply: Reply };
type Msg = { from: 'bot' | 'user'; text: string; actions?: ChatAction[] };

const wa = (msg: string): ChatAction => ({
  label: 'Chat on WhatsApp',
  href: `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
});
const DEFAULT_CHIPS = ['Website price?', 'See samples', 'What services?', 'WhatsApp number', 'Book a call'];
const PRICE_CHIPS = ['Monthly plan ₹899', 'One-time price', 'E-commerce price', 'SEO price', 'See samples'];
const SAMPLE_CHIPS = ['Dental sample', 'School sample', 'Coaching sample', 'Gym sample', 'Salon sample', 'Wedding sample'];

const INTENTS: Intent[] = [
  { keys: ['monthly plan', 'per month', '899', 'monthly website', 'mahina', 'rent'], reply: { text: 'Our managed website plan starts at ₹899/month, with a one-time setup of ₹2,999. It is the easiest way to start without a large upfront payment.\n\nWant me to check which plan fits your business?', actions: [{ label: 'See pricing', href: '/pricing' }, wa('Hi Ideovent, I want details of the ₹899/month website plan.')], chips: PRICE_CHIPS } },
  { keys: ['one-time', 'one time', 'outright', 'lifetime', 'ownership', 'own my website', 'ek baar'], reply: { text: 'Prefer to own it outright? One-time websites start from ₹7,999, and most business website packages are ₹9,999–₹27,999 depending on pages and features.\n\nTell us your business type on WhatsApp for an exact quote.', actions: [{ label: 'See pricing', href: '/pricing' }, wa('Hi Ideovent, please quote a one-time website for my business.')], chips: PRICE_CHIPS } },
  { keys: ['ecommerce price', 'e-commerce price', 'online store price', 'shop price', 'store cost'], reply: { text: 'E-commerce pricing depends on product count, payments and delivery setup. You can start with a managed website from ₹899/month (₹2,999 setup) or an outright website from ₹7,999, then add store features as needed.\n\nShare how many products you plan to sell and we will quote exactly.', actions: [wa('Hi Ideovent, I want an e-commerce website. Please share pricing.'), { label: 'E-commerce service', href: '/services/e-commerce' }], chips: PRICE_CHIPS } },
  { keys: ['seo price', 'seo cost', 'seo charges', 'google ranking price'], reply: { text: 'SEO starts from ₹4,999/month. The right plan depends on your city, competition and whether you need local SEO (Google Maps) or full website SEO.\n\nSend your website or business name on WhatsApp for a free first look.', actions: [{ label: 'SEO service', href: '/services/seo' }, wa('Hi Ideovent, I want SEO pricing for my business.')], chips: ['What services?', 'See samples', 'WhatsApp number'] } },
  { keys: ['portal price', 'crm price', 'erp price', 'software price', 'custom software cost', 'app price', 'mobile app cost', 'application price'], reply: { text: 'Business portals and dashboards are typically ₹49,999–₹99,999. Custom software starts from ₹99,999. Mobile app pricing depends on features, so we quote after a short requirement chat.\n\nTell us what you want the system to do and we will give a clear estimate.', actions: [{ label: 'Software service', href: '/services/custom-software' }, wa('Hi Ideovent, I need custom software / an app. Please share pricing.')], chips: ['What services?', 'Book a call', 'WhatsApp number'] } },
  { keys: ['price', 'pricing', 'cost', 'charge', 'charges', 'rate', 'kitna', 'paisa', 'budget', 'quote', 'quotation', 'estimate', 'fees', 'package', 'plans', 'plan'], reply: { text: 'Here is our starting pricing:\n• Managed website: ₹899/month + ₹2,999 one-time setup\n• Own it outright: from ₹7,999 (most packages ₹9,999–₹27,999)\n• SEO: from ₹4,999/month\n• Portals/dashboards: ₹49,999–₹99,999\n• Custom software: from ₹99,999\n\nWhich one are you interested in?', actions: [{ label: 'Full pricing', href: '/pricing' }, wa('Hi Ideovent, please share pricing for my requirement.')], chips: PRICE_CHIPS } },
  { keys: ['discount', 'offer', 'deal', 'cheaper', 'kam karo', 'best price'], reply: { text: 'The ₹899/month managed plan is already our lowest-cost way to get online. For a bundle (website + SEO, or multiple locations), message us on WhatsApp and we will see the best package we can offer.', actions: [wa('Hi Ideovent, is there a bundle offer for website + SEO?'), { label: 'See pricing', href: '/pricing' }], chips: PRICE_CHIPS } },
  { keys: ['emi', 'installment', 'instalment', 'advance', 'payment terms', 'pay later', 'kist'], reply: { text: 'You do not need a big upfront payment: the managed plan is ₹899/month with ₹2,999 setup. For outright projects it is usually 50% to start and 50% on launch, agreed in writing before we start.', actions: [wa('Hi Ideovent, what are your payment terms?')], chips: PRICE_CHIPS } },
  { keys: ['sample', 'demo', 'portfolio', 'previous work', 'past work', 'examples', 'example', 'dikhao', 'design dikha', 'work dikha', 'live sites'], reply: { text: 'See our live client websites and software on the work page — dental, coaching, wedding, real estate and more, each with its live link.\n\nTap your industry below and we will point you to the closest match.', actions: [{ label: 'See live samples', href: '/work' }, wa('Hi Ideovent, please share website samples for my industry.')], chips: SAMPLE_CHIPS } },
  { keys: ['dental', 'dentist', 'clinic', 'doctor', 'hospital', 'physio'], reply: { text: 'Yes — we build clinic and dental websites with services, doctor profiles, timings, Google Maps and WhatsApp appointment enquiries. See live clinic samples on our work page.', actions: [{ label: 'See clinic samples', href: '/work' }, wa('Hi Ideovent, I need a website for my clinic/dental practice.')], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['school', 'college', 'coaching', 'institute', 'tuition', 'academy', 'education'], reply: { text: 'Yes — school and coaching websites can include courses, admissions enquiry forms, results/toppers, gallery, fees information and WhatsApp enquiry buttons. See live education samples on our work page.', actions: [{ label: 'See education samples', href: '/work' }, wa('Hi Ideovent, I need a website for my school/coaching institute.')], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['gym', 'fitness', 'yoga', 'salon', 'spa', 'beauty', 'wedding', 'photographer', 'photography'], reply: { text: 'Yes — we have live samples for gyms, salons and wedding businesses, with packages, gallery, offers and WhatsApp booking enquiries. Open the work page to see them live.', actions: [{ label: 'See live samples', href: '/work' }, wa('Hi Ideovent, please share samples for my business type.')], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['restaurant', 'cafe', 'real estate', 'property', 'lawyer', 'advocate', 'ngo', 'shop', 'store', 'boutique'], reply: { text: 'Yes, we build websites for restaurants, real estate, law firms, NGOs and retail businesses too — with menus/listings, enquiry forms and WhatsApp buttons. See live examples on our work page.', actions: [{ label: 'See live samples', href: '/work' }, wa('Hi Ideovent, I need a website for my business. Please share samples.')], chips: ['Website price?', 'What services?', 'WhatsApp number'] } },
  { keys: ['service', 'services', 'what do you do', 'kya karte', 'offerings', 'solutions'], reply: { text: 'We help with:\n• Web design & development\n• E-commerce websites\n• SEO & Google visibility\n• Branding & UI/UX\n• Custom software, portals & CRM\n• Website care & maintenance\n\nWhich service do you need?', actions: [{ label: 'All services', href: '/services' }, wa('Hi Ideovent, I want to discuss a service.')], chips: ['Website price?', 'SEO price', 'E-commerce price', 'See samples'] } },
  { keys: ['ecommerce', 'e-commerce', 'online store', 'sell online', 'online selling', 'payment gateway', 'razorpay', 'upi payment'], reply: { text: 'Yes, we build e-commerce websites with product pages, cart, online payments (UPI/cards via payment gateway), and WhatsApp order enquiries. Pricing depends on products and features — share your product count for an exact quote.', actions: [{ label: 'E-commerce service', href: '/services/e-commerce' }, wa('Hi Ideovent, I want to sell online. Please share e-commerce details.')], chips: ['E-commerce price', 'See samples', 'WhatsApp number'] } },
  { keys: ['seo', 'google ranking', 'rank on google', 'google maps', 'local seo', 'traffic'], reply: { text: 'Our SEO service covers technical fixes, on-page content, local SEO/Google Maps visibility and monthly reporting. Plans start from ₹4,999/month.\n\nSend your website on WhatsApp for a free first look.', actions: [{ label: 'SEO service', href: '/services/seo' }, wa('Hi Ideovent, I want SEO for my business.')], chips: ['SEO price', 'Website price?', 'WhatsApp number'] } },
  { keys: ['logo', 'branding', 'brand identity', 'ui ux', 'ui/ux', 'design only'], reply: { text: 'Yes, we do branding and UI/UX design — logo, colours, typography and page design that matches your business. Branding is often bundled with a website package, so ask us on WhatsApp for the best combined price.', actions: [{ label: 'Branding service', href: '/services/branding' }, wa('Hi Ideovent, I need logo/branding design.')], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['maintenance', 'support', 'update my website', 'website care', 'amc', 'hosting', 'domain'], reply: { text: 'Yes, we provide website care: updates, backups, small content changes and support. The ₹899/month managed plan is built for exactly this — we manage the site so you do not have to. Every launch also includes 30 days of free fixes. Domain/hosting needs are confirmed in your quote before you pay anything.', actions: [wa('Hi Ideovent, I need website maintenance/support.'), { label: 'See pricing', href: '/pricing' }], chips: ['Monthly plan ₹899', 'WhatsApp number', 'Book a call'] } },
  { keys: ['redesign', 'revamp', 'old website', 'existing website', 'improve my website'], reply: { text: 'Yes, we redesign existing websites — faster, mobile-friendly and built to get enquiries. Send your current website link on WhatsApp and we will tell you honestly what needs fixing.', actions: [wa('Hi Ideovent, I want to redesign my existing website. Here is the link:')], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['whatsapp', 'number', 'phone', 'call you', 'contact', 'baat karni', 'mobile number'], reply: { text: 'You can reach us fastest on WhatsApp: +91 77619 21786.\nEmail: contact@ideovent.in\nWe usually reply during working hours, Mon–Sat, 9 AM–7 PM IST.', actions: [wa('Hi Ideovent, I have a question.'), { label: 'Contact page', href: '/contact' }], chips: ['Book a call', 'Website price?', 'See samples'] } },
  { keys: ['email', 'mail id', 'gmail'], reply: { text: 'Our email is contact@ideovent.in. For a faster reply, WhatsApp us on +91 77619 21786.', actions: [wa('Hi Ideovent, I have a question.'), { label: 'Contact page', href: '/contact' }], chips: DEFAULT_CHIPS } },
  { keys: ['address', 'location', 'where are you', 'kahan', 'office', 'delhi', 'saket'], reply: { text: 'We are based in Saket, New Delhi, and work with clients across India online. Meetings are usually on call/WhatsApp first — book a call and we will take it from there.', actions: [{ label: 'Contact page', href: '/contact' }, wa('Hi Ideovent, I want to book a meeting/call.')], chips: ['Book a call', 'WhatsApp number'] } },
  { keys: ['timing', 'timings', 'hours', 'open', 'working hours', 'kab khulta'], reply: { text: 'Our working hours are Monday–Saturday, 9 AM–7 PM IST. Leave a WhatsApp message any time and we will reply in working hours.', actions: [wa('Hi Ideovent, I have a question.')], chips: DEFAULT_CHIPS } },
  { keys: ['book a call', 'book call', 'meeting', 'appointment', 'schedule', 'demo call', 'consultation'], reply: { text: 'Happy to talk. WhatsApp us your name, business type and a good time (Mon–Sat, 9 AM–7 PM IST), and we will confirm your call.', actions: [wa('Hi Ideovent, I want to book a call. My business is: '), { label: 'Contact page', href: '/contact' }], chips: ['Website price?', 'See samples'] } },
  { keys: ['how long', 'timeline', 'delivery', 'kitne din', 'time lagega', 'deadline', 'urgent'], reply: { text: 'Typical timelines: a landing page in 2–3 weeks, a business website in 3–5 weeks, and a portal in 6–10 weeks, depending on content readiness. Share your requirement on WhatsApp and we will confirm a clear timeline before you commit.', actions: [wa('Hi Ideovent, how long will my website take? My requirement is: ')], chips: ['Website price?', 'Book a call'] } },
  { keys: ['process', 'how it works', 'steps', 'start', 'get started', 'order', 'buy', 'banwana', 'website chahiye', 'i need a website', 'need website', 'new website'], reply: { text: 'Getting started is simple:\n1. Tell us your business and goal on WhatsApp\n2. We share samples and an exact quote\n3. You approve the design direction\n4. We build, you review, we launch\n\nShall we start with your business type?', actions: [wa('Hi Ideovent, I need a website for my business.'), { label: 'See samples first', href: '/work' }], chips: ['Website price?', 'See samples', 'WhatsApp number'] } },
  { keys: ['revision', 'changes', 'change karna', 'edit'], reply: { text: 'Two structured revision rounds are included, plus 30 days of free fixes after launch. On the managed plan, small updates are handled by us.', actions: [wa('Hi Ideovent, how do revisions/updates work?')], chips: ['Monthly plan ₹899', 'Website price?'] } },
  { keys: ['mobile friendly', 'responsive', 'mobile par', 'speed', 'fast website'], reply: { text: 'Yes — every website we build is mobile-friendly and fast, since most of your customers will visit from a phone. Open any sample on our work page on your mobile to check.', actions: [{ label: 'See live samples', href: '/work' }], chips: ['Website price?', 'See samples'] } },
  { keys: ['hindi', 'multilingual', 'language', 'english hindi'], reply: { text: 'Yes, we can build English, Hindi or multilingual websites depending on your audience. Tell us which languages you need on WhatsApp and we will include it in the quote.', actions: [wa('Hi Ideovent, I need a Hindi/multilingual website.')], chips: ['Website price?', 'WhatsApp number'] } },
  { keys: ['career', 'careers', 'internship', 'intern', 'job', 'hiring', 'launchpad', 'training', 'course'], reply: { text: 'For internships and careers, see our Launchpad/careers pages — that is where current openings and programme details are listed. Please apply from there so nothing gets lost in chat.', actions: [{ label: 'Launchpad', href: '/launchpad' }, { label: 'Careers', href: '/careers' }], chips: ['What services?', 'WhatsApp number'] } },
  { keys: ['about', 'who are you', 'company', 'why ideovent', 'why choose', 'experience', 'clients'], reply: { text: 'Ideovent is a New Delhi-based web design and software studio. We focus on websites that bring enquiries, not just look good — see our live client work on the work page.', actions: [{ label: 'About us', href: '/about' }, { label: 'See live work', href: '/work' }], chips: ['Website price?', 'See samples', 'Book a call'] } },
  { keys: ['human', 'agent', 'real person', 'talk to someone', 'representative', 'customer care'], reply: { text: 'Of course — a real person from our team replies on WhatsApp (+91 77619 21786), Mon–Sat, 9 AM–7 PM IST. Tap below and your question goes straight to us.', actions: [wa('Hi Ideovent, I want to talk to your team.')], chips: ['Book a call', 'Website price?'] } },
  { keys: ['thank', 'thanks', 'shukriya', 'dhanyavaad', 'great', 'nice', 'good'], reply: { text: 'You are welcome! If you would like samples or an exact quote for your business, WhatsApp us any time: +91 77619 21786.', actions: [wa('Hi Ideovent, thanks! I want to discuss my website.')], chips: DEFAULT_CHIPS } },
  { keys: ['bye', 'goodbye', 'see you', 'later'], reply: { text: 'Goodbye for now! We are on WhatsApp at +91 77619 21786 whenever you are ready.', actions: [wa('Hi Ideovent!')], chips: DEFAULT_CHIPS } },
  { keys: ['hi', 'hello', 'hey', 'namaste', 'namaskar', 'salaam', 'assalam', 'good morning', 'good afternoon', 'good evening'], reply: { text: 'Hello! Welcome to Ideovent. I can instantly answer questions on pricing, samples, services and contact details.\n\nWhat would you like to know?', chips: DEFAULT_CHIPS } },
];

function findReply(raw: string): Reply {
  const q = ` ${raw.toLowerCase().replace(/[^a-z0-9₹/\- ]/g, ' ').replace(/\s+/g, ' ')} `;
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    for (const key of intent.keys) {
      const hit = key.includes(' ') || key.includes('-') || key.includes('/') ? q.includes(key) : q.includes(` ${key} `) || q.includes(` ${key}s `);
      if (hit && key.length > bestScore) { best = intent; bestScore = key.length; }
    }
  }
  if (best) return best.reply;
  return {
    text: 'I could not match that to a fixed answer yet — but our team can help directly on WhatsApp (+91 77619 21786). Tap below and your question will be sent as-is.\n\nYou can also try: price, samples, services, SEO, e-commerce or contact.',
    actions: [wa(`Hi Ideovent, my question is: ${raw}`)],
    chips: DEFAULT_CHIPS,
  };
}

const HIDDEN = ['/admin', '/crm', '/checkout', '/pitch', '/demo', '/site'];

export default function FixedReplyChatbot() {
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setMounted(true), 1500); return () => window.clearTimeout(t); }, []);
  const [open, setOpen] = useState(false); useEffect(() => { setOpen(false); }, [pathname]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(DEFAULT_CHIPS);
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Hi! I am the Ideovent assistant. Ask me about website pricing, live samples, services, or tap WhatsApp to talk to our team.' }]);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = scrollRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, typing, open]);
  if (!mounted || HIDDEN.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMsgs((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    const reply = findReply(text);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', text: reply.text, actions: reply.actions }]);
      setChips(reply.chips ?? DEFAULT_CHIPS);
      setTyping(false);
    }, 450);
  };

  return (
    <div className="fixed bottom-24 right-4 z-[9999] md:bottom-4" style={{     fontFamily: 'inherit' }}>
      {open && (
        <section aria-label="Ideovent chat" style={{ width: 'min(340px, calc(100vw - 24px))', height: 'min(500px, calc(100dvh - 110px))', display: 'flex', flexDirection: 'column', background: '#fff', color: '#10231c', borderRadius: 18, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,.35)', marginBottom: 12, border: '1px solid rgba(0,0,0,.08)' }}>
          <div className="ideovent-chat-header" style={{ background: '#0b3d2e', color: '#fff', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div>
              <strong style={{ display: 'block', fontSize: 16 }}>Ideovent Assistant</strong>
              <span style={{ fontSize: 12, opacity: 0.85 }}>Instant fixed replies · Mon–Sat, 9 AM–7 PM IST</span>
            </div>
            <button type="button" aria-label="Close chat" onClick={() => setOpen(false)} style={{ background: 'rgba(255,255,255,.15)', color: '#fff', border: 0, borderRadius: 999, width: 32, height: 32, cursor: 'pointer', fontSize: 16 }}>×</button>
          </div>
          <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: 14, background: '#f4f7f5', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
                <div style={{ background: m.from === 'user' ? '#0b3d2e' : '#fff', color: m.from === 'user' ? '#fff' : '#10231c', padding: '10px 12px', borderRadius: m.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', fontSize: 14, lineHeight: 1.5, whiteSpace: 'pre-line', boxShadow: '0 1px 3px rgba(0,0,0,.08)' }}>{m.text}</div>
                {m.actions && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                    {m.actions.map((a) => a.href.startsWith('/') ? (
                      <Link key={a.label} to={a.href} onClick={() => setOpen(false)} style={{ fontSize: 13, fontWeight: 600, color: '#0b3d2e', background: '#dff3e8', padding: '7px 10px', borderRadius: 999, textDecoration: 'none' }}>{a.label}</Link>
                    ) : (
                      <a key={a.label} href={a.href} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: '#fff', background: '#1faa55', padding: '7px 10px', borderRadius: 999, textDecoration: 'none' }}>{a.label}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && <div style={{ alignSelf: 'flex-start', background: '#fff', padding: '10px 12px', borderRadius: '14px 14px 14px 4px', fontSize: 14, color: '#5b6b63' }}>Typing…</div>}
          </div>
          <div style={{ padding: '8px 12px 4px', display: 'flex', flexWrap: 'wrap', gap: 6, background: '#fff' }}>
            {chips.map((c) => (
              <button key={c} type="button" onClick={() => send(c)} style={{ fontSize: 13, border: '1px solid #0b3d2e', color: '#0b3d2e', background: '#fff', borderRadius: 999, padding: '6px 10px', cursor: 'pointer' }}>{c}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} style={{ display: 'flex', gap: 8, padding: 12, background: '#fff' }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask price, samples, services…" aria-label="Type your question" style={{ flex: 1, minWidth: 0, border: '1px solid #cfd8d2', borderRadius: 999, padding: '10px 14px', fontSize: 14, color: '#10231c', background: '#fff' }} />
            <button type="submit" aria-label="Send message" style={{ background: '#0b3d2e', color: '#fff', border: 0, borderRadius: 999, padding: '10px 16px', fontWeight: 700, cursor: 'pointer' }}>Send</button>
          </form>
        </section>
      )}
      <button type="button" aria-label={open ? 'Close Ideovent chat' : 'Open Ideovent chat'} aria-expanded={open} onClick={() => setOpen((v) => !v)} style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, background: '#0b3d2e', color: '#fff', border: 0, borderRadius: 999, padding: '13px 18px', fontSize: 15, fontWeight: 700, cursor: 'pointer', boxShadow: '0 12px 32px rgba(0,0,0,.35)' }}>
        <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: 999, background: '#25d366', display: 'inline-block' }} />
        {open ? 'Close chat' : 'Chat with us'}
      </button>
    </div>
  );
}
